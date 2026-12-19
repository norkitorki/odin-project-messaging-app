class User < ApplicationRecord
  include TimeHelper
  include CoolId::Model
  cool_id prefix: "u", length: 8, id_field: :pub_id

  devise :database_authenticatable, :registerable, :rememberable

  IMAGE_CONTENT_TYPES = %w[ image/png image/jpeg ].freeze

  scope :ordered_by_username, -> { order(:username) }
  scope :with_avatar, -> { includes(:avatar_blob).map(&:json_with_avatar) }

  validates :username, presence: true, uniqueness: true, length: { maximum: 20 }
  validates :avatar, content_type: IMAGE_CONTENT_TYPES, size: { less_than: 1.megabytes }
  validates :color, length: { is: 7 }, format: { with: /\A#[a-zA-Z0-9]{6}\z/, message: "must be 6 digit hex color code" }
  validates :password, presence: true
  validates :password_confirmation, presence: true
  validate :passwords_match

  has_one_attached :avatar

  has_many :chat_rooms, dependent: :destroy_async
  has_many :chats, through: :chat_rooms
  has_many :created_chats,
    class_name: "Chat",
    foreign_key: :admin_id,
    dependent: :destroy

  has_many :messages, dependent: :destroy_async

  has_many :requests,
    class_name: "Request",
    foreign_key: :receiver_id,
    dependent: :destroy

  has_many :initiated_requests,
    class_name: "Request",
    foreign_key: :initiator_id,
    dependent: :destroy

  has_many :private_messages,
    foreign_key: :receiver_id,
    dependent: :destroy_async

  has_many :sent_private_messages,
    class_name: "PrivateMessage",
    foreign_key: :initiator_id,
    dependent: :destroy_async

  has_and_belongs_to_many :contacts,
    class_name: "User",
    join_table: :contacts,
    foreign_key: :user_id,
    association_foreign_key: :contact_id,
    after_add: :create_opposite_contact

  before_destroy :destroy_contacts

  def available_chats
    Chat.joins(:users)
      .where(chat_rooms: { user: self, blocked: false })
      .or(Chat.where("chats.private = false AND chats.id NOT IN (SELECT DISTINCT(chat_id) FROM chat_rooms WHERE user_id = ?)", id)).distinct
  end

  def remove_contact(user)
    return if !user.is_a?(self.class) || user == self

    removal = Contact.where(user_id: id, contact_id: user.id).or(Contact.where(user_id: user.id, contact_id: id)).destroy_all
    !removal.empty?
  end

  def as_json
    super.except("id", "created_at")
  end

  def json_with_avatar
    avatar_obj = { avatar: { url: Rails.application.routes.url_helpers.rails_blob_path(avatar, disposition: "attachment", only_path: true), filename: avatar.filename.to_s } } if avatar.attached?
    as_json.merge(avatar_obj || {})
  end

  private

  def passwords_match
    errors.add(:password_confirmation, "doesn't match password") if password != password_confirmation
  end

  def create_opposite_contact(user)
    Contact.create!(user_id: user.id, contact_id: id)
  end

  def destroy_contacts
    Contact.where(user_id: id).or(Contact.where(contact_id: id)).destroy_all
  end
end
