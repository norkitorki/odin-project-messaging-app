class AddBlockedToChatRooms < ActiveRecord::Migration[8.1]
  def change
    add_column :chat_rooms, :blocked, :boolean, default: false, null: false
  end
end
