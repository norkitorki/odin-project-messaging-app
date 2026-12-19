import React, { useEffect, useState } from "react";
import layoutStyles from "@stylesheets/Layout.module.css";
import styles from "@stylesheets/Forms.module.css";
import {
  Checkbox,
  FileField,
  Form,
  PasswordField,
  SubmitButton,
  TextArea,
  TextField,
} from "@javascript/components";
import { Delete, Logout } from "@components/Icons";
import { HexColorPicker } from "react-colorful";

const ErrorMessages = ({ errors, property }) => {
  if (!errors || !errors[property]) return null;

  return (
    <div className={styles.formErrors}>
      {errors[property].map((message, index) => (
        <p key={index}>{message}</p>
      ))}
    </div>
  );
};

const FocusInvalidInput = ({ form, idPrefix }) => {
  useEffect(() => {
    if (form.errors) {
      const errorKey = Object.keys(form.errors)[0];
      document.getElementById(`${idPrefix}_${errorKey}`)?.focus();
    }
  }, [form.errors]);
};

const confirmSubmission = (message) => {
  return (event) => !confirm(message) && event.preventDefault();
};

export const AvatarForm = ({ form }) => (
  <>
    <FocusInvalidInput form={form} idPrefix={"avatar"} />
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.modalForm}
      data-sg-visit
    >
      <input {...form.inputs.formAction} />
      <FileField
        {...form.inputs.avatar}
        className={styles.imageSelector}
        label="Avatar (Max file size 1MB)"
      />
      <ErrorMessages errors={form.errors} property={"avatar"} />
      <PasswordField {...form.inputs.password} label="Current Password" />
      <ErrorMessages errors={form.errors} property={"password"} />
      <PasswordField
        {...form.inputs.passwordConfirmation}
        label="Confirm Password"
      />
      <ErrorMessages errors={form.errors} property={"password_confirmation"} />
      <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
    </Form>
  </>
);

export const AddMessageForm = ({
  form,
  messageValue,
  parentId,
  onSubmit,
  replying = false,
}) => (
  <Form
    {...form.form}
    extras={form.extras}
    className={styles.modalForm}
    onSubmit={onSubmit}
    data-sg-visit
  >
    <input {...form.inputs.chatId} />
    {parentId && <input {...form.inputs.parentId} value={parentId} />}
    <TextArea
      {...form.inputs.value}
      id={replying ? "reply_value" : "new_value"}
      className={styles.messageInput}
      value={messageValue}
      label={`Add ${replying ? "Reply" : "Message"}`}
      required
    />
    <FileField
      {...form.inputs.images}
      className={styles.imageSelector}
      label="Images"
    />
    <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
  </Form>
);

export const AddPrivateMessageForm = ({ form, onSubmit }) => (
  <Form
    {...form.form}
    extras={form.extras}
    className={styles.modalForm}
    onSubmit={onSubmit}
    data-sg-visit
  >
    <input {...form.inputs.userId} />
    <TextArea
      {...form.inputs.value}
      id={"new_value"}
      className={styles.messageInput}
      label="Add Message"
      required
    />
    <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
  </Form>
);

export const UserBlockForm = ({ form, userId, unblock = false }) => {
  const onSubmit = confirmSubmission(
    "Blocking this user will delete all user messages and prevent them from interacting with the chat. Are you sure?",
  );

  return (
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.userBlockForm}
      onSubmit={unblock ? null : onSubmit}
    >
      <input {...form.inputs.chatId} />
      <input {...form.inputs.userId} value={userId} />
      <SubmitButton
        {...form.inputs.submit}
        className={unblock ? styles.buttonSubmit : layoutStyles.buttonDanger}
      />
    </Form>
  );
};

export const UsernameBlockForm = ({ form }) => {
  return (
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.modalForm}
      data-sg-visit
    >
      <input {...form.inputs.chatId} />
      <TextField
        {...form.inputs.username}
        label="Block A User from your Chat"
        placeholder="Username"
        autoFocus
        required
      />
      <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
    </Form>
  );
};

export const ChatRequestForm = ({ form }) => (
  <>
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.modalForm}
      data-sg-visit
    >
      <input {...form.inputs.chatId} />
      <input {...form.inputs.requestType} />
      <TextField
        {...form.inputs.receiver}
        placeholder="Username"
        label="Invite A User to your chat"
        list="invite-users"
        autoFocus
        required
      />
      <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
    </Form>
    <datalist id="invite-users">
      {form.users.map((user) => (
        <option key={user.pub_id}>{user.username}</option>
      ))}
    </datalist>
  </>
);

export const ColorForm = ({ form, user }) => {
  const [color, setColor] = useState(user.color);

  return (
    <>
      <FocusInvalidInput form={form} idPrefix={"color"} />
      <Form
        {...form.form}
        extras={form.extras}
        className={styles.modalForm}
        data-sg-visit
      >
        <input {...form.inputs.formAction} />
        <input {...form.inputs.color} defaultValue={color} />
        <label>
          <h3 className={styles.coloredUser} style={{ color }}>
            Update Your Color
          </h3>
          <HexColorPicker color={color} onChange={setColor} />
        </label>
        <PasswordField {...form.inputs.password} label="Current Password" />
        <ErrorMessages errors={form.errors} property={"password"} />
        <PasswordField
          {...form.inputs.passwordConfirmation}
          label="Password Confirmation"
        />
        <ErrorMessages
          errors={form.errors}
          property={"password_confirmation"}
        />
        <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
      </Form>
    </>
  );
};

export const DeleteAvatarForm = ({ form }) => {
  const onSubmit = confirmSubmission(
    "You are about to delete your avatar. Are you sure?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <SubmitButton
        {...form.inputs.submit}
        className={layoutStyles.buttonDanger}
      />
    </Form>
  );
};

export const DeleteChatForm = ({ form }) => {
  const onSubmit = confirmSubmission(
    "You are about to delete this chat. Are you sure?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <input {...form.inputs.chatId} />
      <SubmitButton
        {...form.inputs.submit}
        className={layoutStyles.buttonDanger}
      />
    </Form>
  );
};

export const DeleteMessageForm = ({ form, messageId }) => {
  const onSubmit = confirmSubmission(
    "You are about to delete this message. Are you sure?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <input {...form.inputs.messageId} value={messageId} />
      <button
        type="submit"
        title="delete message"
        className={styles.messageDeleteButton}
      >
        <Delete />
      </button>
    </Form>
  );
};

export const DeletePrivateMessageForm = ({ form, messageId }) => {
  const onSubmit = confirmSubmission(
    "Are you sure that you would like to delete this message?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <input {...form.inputs.messageId} value={messageId} />
      <button
        type="submit"
        title="delete private message"
        className={styles.messageDeleteButton}
      >
        <Delete />
      </button>
    </Form>
  );
};

export const DeleteUserForm = ({ form }) => {
  const onSubmit = confirmSubmission(
    "Performing this action will delete your user account. Are you sure?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <SubmitButton
        {...form.inputs.submit}
        className={layoutStyles.buttonDanger}
      />
    </Form>
  );
};

export const EditChatForm = ({ form, onSubmit, chat }) => {
  return (
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.modalForm}
      onSubmit={onSubmit}
      data-sg-visit
    >
      <input {...form.inputs.chatId} />
      <TextField
        {...form.inputs.name}
        label="Name"
        defaultValue={chat.name}
        autoFocus
      />
      <label>
        Private?
        <Checkbox {...form.inputs.private} />
      </label>
      <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
    </Form>
  );
};

export const EditMessageForm = ({
  form,
  message,
  imagePreviews,
  setEditingMessage,
}) => {
  const cancelForm = () => setEditingMessage(null);

  return (
    <Form
      {...form.form}
      extras={form.extras}
      onSubmit={cancelForm}
      className={styles.modalForm}
      data-sg-visit
    >
      <input {...form.inputs.messageId} value={message.pub_id} />
      <TextArea
        {...form.inputs.value}
        className={styles.messageInput}
        label="Edit Message"
        defaultValue={message.value}
        autoFocus
      />
      {imagePreviews?.length > 0 && (
        <fieldset>
          <legend>Delete Images</legend>
          {imagePreviews.map((preview) => (
            <label key={preview.key}>
              <img src={preview.url} alt={preview.filename} />
              <input {...form.inputs.images} value={preview.key} />
            </label>
          ))}
        </fieldset>
      )}
      <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
    </Form>
  );
};

export const EditPasswordForm = ({ form }) => (
  <>
    <FocusInvalidInput form={form} idPrefix={"user"} />
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.modalForm}
      data-sg-visit
    >
      <input {...form.inputs.formAction} />
      <PasswordField {...form.inputs.password} label="New Password" />
      <ErrorMessages errors={form.errors} property={"password"} />
      <PasswordField
        {...form.inputs.passwordConfirmation}
        label="Confirm New Password"
      />
      <ErrorMessages errors={form.errors} property={"password_confirmation"} />
      <PasswordField
        {...form.inputs.currentPassword}
        label="Current Password"
      />
      <ErrorMessages errors={form.errors} property={"current_password"} />
      <SubmitButton
        {...form.inputs.submit}
        className={layoutStyles.buttonInfo}
      />
    </Form>
  </>
);

export const FriendRequestForm = ({ form, userId }) => (
  <Form {...form.form} extras={form.extras} data-sg-visit>
    <input {...form.inputs.requestType} />
    <input {...form.inputs.receiver} value={userId} />
    <SubmitButton {...form.inputs.submit} className={layoutStyles.buttonInfo} />
  </Form>
);

export const JoinChatForm = ({ form }) => (
  <Form {...form.form} extras={form.extras} data-sg-visit>
    <input {...form.inputs.chatId} />
    <SubmitButton {...form.inputs.submit} className={layoutStyles.buttonInfo} />
  </Form>
);

export const LeaveChatForm = ({ form }) => {
  const onSubmit = confirmSubmission(
    "You are about to leave the chat. Are you sure?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <input {...form.inputs.chatId} />
      <SubmitButton
        {...form.inputs.submit}
        className={layoutStyles.buttonDanger}
      />
    </Form>
  );
};

export const NewChatForm = ({ form }) => (
  <>
    <FocusInvalidInput form={form} idPrefix={"chat"} />
    <Form
      {...form.form}
      extras={form.extras}
      className={styles.newChatForm}
      data-sg-visit
    >
      <div>
        <TextField {...form.inputs.name} label="Name" />
        <ErrorMessages errors={form.errors} property={"name"} />
      </div>
      <label>
        Private Chat?
        <Checkbox {...form.inputs.private} />
      </label>
      <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
    </Form>
  </>
);

export const NewUserForm = ({ form }) => {
  const [username, setUsername] = useState("");
  const [color, setColor] = useState("#ffffff");
  const updateUsername = (e) => setUsername(e.target.value);

  return (
    <>
      <FocusInvalidInput form={form} idPrefix={"user"} />
      <Form
        {...form.form}
        extras={form.extras}
        className={styles.newUserForm}
        data-sg-visit
      >
        <input {...form.inputs.color} defaultValue={color} />
        <div>
          <TextField
            {...form.inputs.username}
            label="Username"
            onChange={updateUsername}
          />
          <ErrorMessages errors={form.errors} property={"username"} />
        </div>
        {username.length > 0 && (
          <div>
            <h3 className={styles.coloredUser} style={{ color }}>
              {username}
            </h3>
            <label>
              Color
              <HexColorPicker color={color} onChange={setColor} />
            </label>
          </div>
        )}
        <div>
          <FileField
            {...form.inputs.avatar}
            className={styles.imageSelector}
            label="Avatar (Max file size 1MB)"
          />
          <ErrorMessages errors={form.errors} property={"avatar"} />
        </div>
        <div>
          <PasswordField {...form.inputs.password} label="Password" />
          <ErrorMessages errors={form.errors} property={"password"} />
        </div>
        <div>
          <PasswordField
            {...form.inputs.passwordConfirmation}
            label="Password Confirmation"
          />
          <ErrorMessages
            errors={form.errors}
            property={"password_confirmation"}
          />
        </div>
        <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
      </Form>
    </>
  );
};

export const RemoveContactForm = ({ form, userId }) => {
  const onSubmit = confirmSubmission(
    "Are you sure that you would like to remove this contact?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <input {...form.inputs.userId} value={userId} />
      <SubmitButton
        {...form.inputs.submit}
        className={layoutStyles.buttonDanger}
      />
    </Form>
  );
};

export const RequestResponseForm = ({ form, accept = false }) => (
  <Form {...form.form} extras={form.extras} data-sg-visit>
    <input {...form.inputs.request} />
    <input {...form.inputs.requestType} />
    {accept && <input {...form.inputs.accept} />}
    <button
      type="submit"
      className={accept ? styles.buttonSubmit : layoutStyles.buttonDanger}
    >
      {accept ? "Accept" : "Decline"}
    </button>
  </Form>
);

export const SignOutForm = ({ form }) => {
  const onSubmit = confirmSubmission(
    "Are you sure that you would like to sign out?",
  );

  return (
    <Form {...form.form} extras={form.extras} onSubmit={onSubmit}>
      <button type="submit" className={styles.signOutButton}>
        <Logout />
      </button>
    </Form>
  );
};

export const SignInForm = ({ form }) => (
  <Form
    {...form.form}
    extras={form.extras}
    className={styles.signInForm}
    data-sg-visit
  >
    <TextField {...form.inputs.username} label="Username" />
    <PasswordField {...form.inputs.password} label="Password" />
    <SubmitButton {...form.inputs.submit} className={styles.buttonSubmit} />
  </Form>
);
