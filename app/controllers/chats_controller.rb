class ChatsController < ApplicationController
  include PaginationHelper

  before_action :authenticate_user!, except: [ :index, :show, :users ]
  before_action :use_jsx_rendering_defaults, except: [ :create, :destroy ]
  before_action :set_up_and_authorize, only: :show

  def index
    chats = (user_signed_in? ? current_user.available_chats : Chat.where(private: false)).includes(:admin).ordered_by_activity.page(params[:page]).per(30)
    @chats, @pages = pagination_data(chats, chats_path, 30, :page, [ :props_at, "data.chats" ])
  end

  def new
    @chat = Chat.new
  end

  def show
    if @chat
      messages = @chat.messages.includes(user: [ :avatar_blob ]).ordered_by_creation
      return redirect_to_message(@chat, messages) if params[:message]

      default_page = params[:page] || (@chat.messages_count / 30.0).ceil
      @messages, @pages = pagination_data(messages.top.includes(:images_blobs).page(default_page).per(30), chat_path(pub_id: @chat.pub_id), 30, :page, [ :props_at, "data.messages" ])
      @new_message = @chat.messages.new
      @replies = chat_replies(messages)
    end
  end

  def create
    @chat = Chat.new(chat_params.merge({ admin: current_user, users: [ current_user ] }))

    if @chat.save
      redirect_to chat_path(@chat.pub_id), notice: "Chat created"
    else
      render :new, status: :unprocessable_content
    end
  end

  def update
    @chat = current_user.chats.find_by(pub_id: params[:chat_id])
    return redirect_back_or_to chats_path, alert: "Chat could not be found" unless @chat

    if @chat.update(chat_params)
      redirect_to chat_path(@chat.pub_id), notice: "Chat has been successfully updated"
    else
      redirect_to chat_path(@chat.pub_id), alert: "Chat could not be updated. Reason: #{@chat.errors.full_messages.first}"
    end
  end

  def destroy
    chat = current_user.chats.find_by(pub_id: params[:chat_id])
    alert = chat&.destroy ? "Chat deleted" : "Chat could not be found"

    redirect_to chats_path, alert: alert
  end

  def users
    @chat = Chat.find_by(pub_id: params[:chat_id])
    @users, @user_pages = pagination_data(@chat.blocked_users.includes(:avatar_blob).ordered_by_username.page(params[:user_page] || 1).per(40), chat_users_path(chat_id: @chat.pub_id, blocked_user_page: params[:blocked_user_page]), 40, :user_page)
    @blocked_users, @blocked_pages = pagination_data(@chat.blocked_users(true).includes(:avatar_blob).ordered_by_username.page(params[:blocked_user_page] || 1).per(40), chat_users_path(chat_id: @chat.pub_id, user_page: params[:user_page]), 40, :blocked_user_page)
  end

  private

  def set_up_and_authorize
    @chat = Chat.find_by(pub_id: params[:pub_id])
    if @chat
      chat_room = ChatRoom.find_by(chat: @chat, user: current_user)
      @user_is_member = !chat_room.nil?
      return redirect_back_or_to chats_path, alert: "You are unauthorized to view this chat" if @chat.private && chat_room.nil?
      redirect_back_or_to chats_path, alert: "You have been blocked from this chat" if user_signed_in? && chat_room && chat_room.blocked
    end
  end

  def chat_params
    params.require(:chat).permit(:name, :private)
  end

  def redirect_to_message(chat, messages)
    message_id = params[:message]
    parent_id = params[:parent] || nil
    index = messages.index { |m| m.pub_id == parent_id || m.pub_id == message_id }
    if index
      page = index / 30 + 1
      redirect_to chat_path(pub_id: chat.pub_id, page: page < 1 ? 1 : page, m: message_id, p: parent_id), status: :found
    end
  end

  def chat_replies(messages)
    replies = Hash.new { |h, k| h[k] = [] }
    messages.sub.each { |message| replies[message.parent_id] << message }
    replies
  end
end
