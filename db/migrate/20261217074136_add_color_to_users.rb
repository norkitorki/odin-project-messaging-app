class AddColorToUsers < ActiveRecord::Migration[8.1]
  def change
    add_column :users, :color, :string, default: "#ffffff", null: false
  end
end
