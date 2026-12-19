import React, { useEffect, useState } from "react";
import styles from "@stylesheets/Message.module.css";
import { useContent } from "@thoughtbot/superglue";
import { Cog, Edit, Link, Reply } from "@components/Icons";
import Modal from "@components/Modal";
import {
  AddMessageForm,
  DeleteMessageForm,
  EditMessageForm,
} from "@javascript/components/Forms";
import Avatar from "@components/Avatar";

export default function Message({ message, chat, replies, openImageInViewer }) {
  const { currentUser, userIsMember, messageQuery, parentQuery, forms } =
    useContent();
  const [editingMessage, setEditingMessage] = useState(null);
  const [replying, setReplying] = useState(false);

  useEffect(() => {
    const id = messageQuery || parentQuery;
    if (id === message.pub_id) {
      const timeoutId = setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          window.scroll({ top: rect.top - rect.height, behavior: "smooth" });
        }
      });
      return () => clearTimeout(timeoutId);
    }
  }, [messageQuery, parentQuery]);

  const editMessage = () => {
    setReplying(false);
    setEditingMessage(editingMessage ? null : message.pub_id);
  };
  const replyToMessage = () => {
    setEditingMessage(null);
    setReplying(!replying);
  };
  const copyMessageLink = async (messageId, parentId) => {
    const url = `${location.origin}/chats/${chat.pub_id}?message=${messageId}${parentId ? `&parent=${parentId}` : ""}`;
    await navigator.clipboard.writeText(url);
    alert("Message link copied to clipboard");
  };
  const replyCallback = () => setReplying(false);

  const isReply = message.parent_id !== null;
  const userIsAuthor = message.user.pub_id === currentUser?.pub_id;
  const userIsAdmin = chat.admin_id === currentUser?.pub_id;

  const MessageActions = () => {
    const [openDropdown, setOpenDropdown] = useState(false);
    const toggleDropdown = () => setOpenDropdown(!openDropdown);

    return (
      <div className={styles.messageActions}>
        <button
          className={`${styles.trigger} ${openDropdown ? styles.active : ""}`}
          onClick={toggleDropdown}
        >
          <Cog title="click to show message actions" />
        </button>
        <div
          className={`${styles.actions} ${openDropdown ? styles.actionsOpen : ""}`}
          onClick={toggleDropdown}
        >
          {currentUser?.pub_id && (
            <>
              {(userIsAuthor || userIsAdmin) && (
                <DeleteMessageForm
                  form={forms.deleteMessageForm}
                  messageId={message.pub_id}
                />
              )}
              {userIsAuthor && (
                <button
                  title="edit message"
                  className={styles.messageEditButton}
                  onClick={editMessage}
                >
                  <Edit />
                </button>
              )}
              {userIsMember && !isReply && (
                <button
                  title="reply to message"
                  className={styles.messageReplyButton}
                  onClick={replyToMessage}
                >
                  <Reply />
                </button>
              )}
              <button
                title="copy message link"
                className={styles.messageLinkButton}
                onClick={() =>
                  copyMessageLink(message.pub_id, message.parent_id)
                }
              >
                <Link />
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  const MessageDetails = () => (
    <div
      className={`${styles.messageDetails} ${isReply ? styles.replyDetails : ""}`}
    >
      <Avatar avatar={message.user.avatar} width={45} />
      <a
        className={styles.authorBadge}
        href={`/users/${message.user.pub_id}`}
        style={{ color: message.user.color }}
        data-sg-visit
      >
        {message.user.username}
      </a>
      {chat.admin.pub_id === message.user.pub_id && (
        <span className={styles.adminBadge}>Admin</span>
      )}
      <span className={styles.messageCreationDate}>
        <>
          {message.created}
          {message.created !== message.updated &&
            ` (updated ${message.updated})`}
        </>
      </span>
      <MessageActions />
    </div>
  );

  const MessageBody = () => (
    <>
      <div className={styles.message}>
        <>
          {message.value}
          {chat.images[message.pub_id] && (
            <div
              onClick={openImageInViewer}
              data-message-id={message.pub_id}
              className={styles.messageImages}
            >
              {chat.images[message.pub_id].previews.map((preview, index) => (
                <img
                  key={index}
                  src={preview.url}
                  alt={preview.filename}
                  data-image-index={index}
                />
              ))}
            </div>
          )}
          {replies?.length > 0 && (
            <div className={styles.replies}>
              <details
                title="replies"
                open={
                  parentQuery === message.pub_id ||
                  messageQuery === message.pub_id
                    ? true
                    : false
                }
              >
                <summary>{replies.length} Replies</summary>
                <ol>
                  {replies.map((message) => (
                    <li id={message.pub_id} key={message.pub_id}>
                      <Message
                        message={message}
                        chat={chat}
                        openImageInViewer={openImageInViewer}
                      />
                    </li>
                  ))}
                </ol>
              </details>
            </div>
          )}
        </>
      </div>
    </>
  );

  return (
    <>
      {isReply ? (
        <>
          <MessageDetails />
          <MessageBody />
        </>
      ) : (
        <details
          id={message.pub_id}
          className={`${styles.messageContainer} ${message.pub_id === messageQuery ? styles.queriedMessage : ""}`}
          open
        >
          <summary>
            <MessageDetails />
          </summary>
          <MessageBody />
        </details>
      )}
      {editingMessage === message.pub_id && (
        <Modal setterFunc={setEditingMessage}>
          <EditMessageForm
            form={forms.editMessageForm}
            message={message}
            imagePreviews={chat.images[message.pub_id]?.previews}
            setEditingMessage={setEditingMessage}
          />
        </Modal>
      )}
      {!isReply && replying && (
        <Modal setterFunc={setReplying}>
          <AddMessageForm
            form={forms.addMessageForm}
            parentId={message.pub_id}
            onSubmit={replyCallback}
            replying={true}
          />
        </Modal>
      )}
    </>
  );
}
