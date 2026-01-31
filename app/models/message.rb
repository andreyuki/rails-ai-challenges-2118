class Message < ApplicationRecord
  belongs_to :chat

  # we want to validate the model to have less than X messages

  validate :max_user_messages, if: -> {role == "user"}

  MAX_USER_MESSAGES = 30

  def max_user_messages
    if chat.messages.count() > MAX_USER_MESSAGES
      errors.add(:content, "You can only send #{MAX_USER_MESSAGES} messages per chat")
    end
  end
end
