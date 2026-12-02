require 'rails_helper'

RSpec.describe "UserBlocks", type: :request do
  fixtures :chats, :users

  describe "POST /chat/block" do
    before do
      sign_in(users(:one))
      chats(:public).users << users(:two)
    end

    it "should block user from the chat" do
      chat = chats(:public)
      user = users(:two)

      expect { post block_user_path(chat_id: chat.pub_id, user_id: user.pub_id) }.to change { ChatRoom.find_by(chat: chat, user: user).blocked }.from(false).to(true)
      expect(flash[:alert]).to eql("#{user.username} has been blocked from your chat")
      expect(response).to redirect_to(chat_users_path(chat.pub_id))
    end

    it "should block user from the chat by username" do
      chat = chats(:public)
      user = users(:two)

      expect { post block_user_path(chat_id: chat.pub_id, user: { username: user.username }) }.to change { ChatRoom.find_by(chat: chat, user: user).blocked }.from(false).to(true)
    end

    it "should delete chat messages from the user" do
      chat = chats(:public)
      user = users(:two)
      3.times { chat.messages.create!(user: user, value: "test") }

      expect { post block_user_path(chat_id: chat.pub_id, user_id: user.pub_id) }.to change { chat.messages.count }.by(-3)
    end

    context "when user is signed out" do
      before do
        sign_out(users(:one))
      end

      it "should redirect to new_user_session path" do
        post block_user_path

        expect(response).to have_http_status(:redirect)
        expect(response).to redirect_to(new_user_session_path)
      end
    end

    context "when chat could not be found" do
      it "should redirect to chats path" do
        post block_user_path(chat_id: "c_invalid", user_id: users(:two).pub_id)

        expect(flash[:alert]).to eq("Chat could not be found")
        expect(response).to redirect_to(chats_path)
      end
    end

    context "when signed in user is not the chat admin" do
      it "should redirect to chat users path" do
        chat = chats(:public_two)
        post block_user_path(chat_id: chat.pub_id, user_id: users(:two).pub_id)

        expect(flash[:alert]).to eq("You are not authorized to block this user")
        expect(response).to redirect_to(chat_users_path(chat.pub_id))
      end
    end

    context "when user could not be found" do
      it "should redirect to chat users path" do
        chat = chats(:public)
        post block_user_path(chat_id: chat.pub_id, user_id: "u_invalid")

        expect(flash[:alert]).to eq("User could not be found")
        expect(response).to redirect_to(chat_users_path(chat.pub_id))
      end
    end

    context "when user is the chat admin" do
      it "should redirect to chat users path" do
        chat = chats(:public)
        post block_user_path(chat_id: chat.pub_id, user_id: users(:one).pub_id)

        expect(flash[:alert]).to eq("You cannot block the chat admin")
        expect(response).to redirect_to(chat_users_path(chat.pub_id))
      end
    end
  end

  describe "DELETE /chat/unblock" do
    before do
      sign_in(users(:one))
      ChatRoom.create!(chat: chats(:public), user: users(:two), blocked: true)
    end

    it "should unblock user from the chat" do
      chat = chats(:public)
      user = users(:two)

      expect { delete unblock_user_path(chat_id: chat.pub_id, user_id: user.pub_id) }.to change { ChatRoom.find_by(chat: chat, user: user).blocked }.from(true).to(false)
      expect(flash[:notice]).to eql("#{user.username} has been unblocked from your chat")
      expect(response).to redirect_to(chat_users_path(chat.pub_id))
    end

    context "when user is signed out" do
      before do
        sign_out(users(:one))
      end

      it "should redirect to new_user_session path" do
        delete unblock_user_path

        expect(response).to have_http_status(:redirect)
        expect(response).to redirect_to(new_user_session_path)
      end
    end

    context "when chat could not be found" do
      it "should redirect to chats path" do
        delete unblock_user_path(chat_id: "c_invalid", user_id: users(:two).pub_id)

        expect(flash[:alert]).to eq("Chat could not be found")
        expect(response).to redirect_to(chats_path)
      end
    end

    context "when signed in user is not the chat admin" do
      it "should redirect to chat users path" do
        chat = chats(:public_two)
        delete unblock_user_path(chat_id: chat.pub_id, user_id: users(:two).pub_id)

        expect(flash[:alert]).to eq("You are not authorized to block this user")
        expect(response).to redirect_to(chat_users_path(chat.pub_id))
      end
    end

    context "when user could not be found" do
      it "should redirect to chat users path" do
        chat = chats(:public)
        delete unblock_user_path(chat_id: chat.pub_id, user_id: "u_invalid")

        expect(flash[:alert]).to eq("User could not be found")
        expect(response).to redirect_to(chat_users_path(chat.pub_id))
      end
    end

    context "when user is the chat admin" do
      it "should redirect to chat users path" do
        chat = chats(:public)
        delete unblock_user_path(chat_id: chat.pub_id, user_id: users(:one).pub_id)

        expect(flash[:alert]).to eq("You cannot block the chat admin")
        expect(response).to redirect_to(chat_users_path(chat.pub_id))
      end
    end
  end
end
