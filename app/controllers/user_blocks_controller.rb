class UserBlocksController < ApplicationController
  before_action :authenticate_user!
  before_action :set_chat_room

  def create
    @chat_room.update(blocked: true)
    @user.messages.where(chat: @chat).destroy_all

    redirect_to chat_users_path(@chat.pub_id), alert: "#{@user.username} has been blocked from your chat"
  end

  def destroy
    @chat_room.update(blocked: false)

    redirect_to chat_users_path(@chat.pub_id), notice: "#{@user.username} has been unblocked from your chat"
  end

  private

  def set_chat_room
    @chat = Chat.find_by(pub_id: params[:chat_id])
    return redirect_to chats_path, alert: "Chat could not be found" unless @chat
    return redirect_back_or_to chat_users_path(@chat.pub_id), alert: "You are not authorized to block this user" unless @chat.admin == current_user

    username = params[:user] && params[:user][:username]
    @user = username ? User.find_by(username: username) : User.find_by(pub_id: params[:user_id])
    return redirect_back_or_to chat_users_path(@chat.pub_id), alert: "User could not be found" unless @user
    return redirect_back_or_to chat_users_path(@chat.pub_id), alert: "You cannot block the chat admin" if @user == current_user

    @chat_room = ChatRoom.find_or_create_by(chat: @chat, user: @user)
  end
end
