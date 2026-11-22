class MessagesController < ApplicationController
  before_action :authenticate_user!
  before_action :check_for_blocked_user

  def create
    return redirect_back_or_to chats_path, alert: "You are not a member of this chat" unless @chat

    message = current_user.messages.new(message_params.merge({ chat_id: @chat.id }))
    if message.save
      redirect_to chat_path(pub_id: @chat.pub_id, message: message.pub_id, parent: message.parent_id), notice: "Message saved"
    else
      redirect_to chat_path(pub_id: @chat.pub_id), alert: "Message could not be saved"
    end
  end

  def update
    return redirect_back_or_to root_path, alert: "Message could not be found" unless @message

    @message.value = message_params[:value]
    message_params[:images]&.each { |key| @message.images.find { |img| img.key == key }.purge_later }
    notice = "Message#{@message.save ? ' ' : ' not '}updated"
    redirect_to chat_path(pub_id: @message.chat.pub_id, message: @message.pub_id, parent: @message.parent_id), notice: notice
  end

  def destroy
    return redirect_to chats_path, alert: "Message could not be found" unless @message

    @message.destroy
    redirect_to chat_path(pub_id: @message.chat.pub_id, message: @message.parent_id), alert: "Message successfully deleted"
  end

  private

  def message_params
    params.require(:message).permit(:value, :parent_id, images: [])
  end

  def check_for_blocked_user
    if params[:chat_id]
      @chat = current_user.chats.find_by(pub_id: params[:chat_id])
      blocked = @chat ? @chat.users.exists?(chat_rooms: { user: current_user, blocked: true }) : false
    elsif params[:message_id]
      @message = current_user.messages.find_by(pub_id: params[:message_id])
      blocked = @message ? @message.chat.users.exists?(chat_rooms: { user: current_user, blocked: true }) : false
    end
    redirect_back_or_to chats_path, alert: "You have been blocked from this chat" if blocked
  end
end
