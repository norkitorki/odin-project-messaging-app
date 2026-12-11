import React, { useRef, useState } from "react";
import styles from "@stylesheets/Chat.module.css";
import { useContent } from "@thoughtbot/superglue";
import ImageViewer, { openImageViewer } from "@components/ImageViewer";
import Message from "@components/Message";
import Pagination from "@components/Pagination";
import Modal from "@components/Modal";
import {
  AddMessageForm,
  ChatRequestForm,
  DeleteChatForm,
  EditChatForm,
  JoinChatForm,
  LeaveChatForm,
  UsernameBlockForm,
} from "@components/Forms";

export function Chat({ chat }) {
  const { currentUser, userIsMember, messages, forms } = useContent();
  const imageViewerRef = useRef();
  const [modalStatus, setModalStatus] = useState(false);

  const openChatForm = () => setModalStatus("editChat");
  const openInviteForm = () => setModalStatus("inviteUser");
  const openMessageForm = () => setModalStatus("addMessage");
  const openBlockUserForm = () => setModalStatus("blockUser");
  const messageCallback = () => setModalStatus(false);
  const openImageInViewer = (event) => {
    const index = event.target.dataset.imageIndex;
    const messageId = event.target.parentElement.dataset.messageId;
    if (!index || !messageId) return;

    const images = chat.images[messageId].full;
    openImageViewer(imageViewerRef.current, images, Number(index));
  };

  const userIsAdmin = currentUser?.pub_id === chat.admin.pub_id;

  return (
    <>
      {userIsMember && (
        <button className={styles.addMessageButton} onClick={openMessageForm}>
          Add Message
        </button>
      )}
      <div className={styles.chatContainer}>
        <div className={styles.chatInfo}>
          <h2>
            {chat.name}{" "}
            <div className={styles.chatDetails}>
              <p className={styles.badge}>
                <span>Admin</span>{" "}
                <a href={`/users/${chat.admin.pub_id}`} data-sg-visit>
                  {chat.admin.username}
                </a>
              </p>
              <p className={styles.badge}>
                <span>{chat.users_count}</span>{" "}
                <a href={`/chats/${chat.pub_id}/users`} data-sg-visit>
                  users
                </a>
              </p>
              <p className={styles.badge}>
                <span>{chat.messages_count}</span> messages
              </p>
            </div>
          </h2>
          {currentUser && (
            <div className={styles.chatActions}>
              {chat.private && userIsAdmin && modalStatus !== "invite" && (
                <button
                  onClick={openInviteForm}
                  className={styles.inviteFormToggle}
                >
                  Invite User
                </button>
              )}
              {!chat.private &&
                !userIsAdmin &&
                !userIsMember &&
                forms.joinChatForm && (
                  <JoinChatForm form={forms.joinChatForm} />
                )}
              {userIsMember &&
                (userIsAdmin ? (
                  <>
                    <button
                      className={styles.editChatToggle}
                      onClick={openChatForm}
                    >
                      Edit Chat
                    </button>
                    <button
                      onClick={openBlockUserForm}
                      className={styles.blockUserButton}
                    >
                      Block User
                    </button>
                    <DeleteChatForm form={forms.deleteChatForm} />
                  </>
                ) : (
                  <LeaveChatForm form={forms.leaveChatForm} />
                ))}
            </div>
          )}
        </div>
        <div className={styles.pagination}>
          <Pagination pages={messages.pages} />
        </div>
        {messages.data.length > 0 && (
          <ol className={styles.messages}>
            {messages.data.map((message) => (
              <li key={message.pub_id}>
                <Message
                  message={message}
                  chat={chat}
                  replies={messages.replies[message.pub_id]}
                  openImageInViewer={openImageInViewer}
                />
              </li>
            ))}
          </ol>
        )}
        <div className={styles.pagination}>
          <Pagination pages={messages.pages} />
        </div>
      </div>
      {modalStatus === "editChat" && (
        <Modal setterFunc={setModalStatus}>
          <EditChatForm
            form={forms.editChatForm}
            onSubmit={messageCallback}
            chat={chat}
          />
        </Modal>
      )}
      {modalStatus === "addMessage" && (
        <Modal setterFunc={setModalStatus}>
          <AddMessageForm
            form={forms.addMessageForm}
            onSubmit={messageCallback}
          />
        </Modal>
      )}
      {modalStatus === "inviteUser" && (
        <Modal setterFunc={setModalStatus}>
          <ChatRequestForm form={forms.chatRequestForm} />
        </Modal>
      )}
      {modalStatus === "blockUser" && (
        <Modal setterFunc={setModalStatus}>
          <UsernameBlockForm form={forms.usernameBlockForm} />
        </Modal>
      )}
      <ImageViewer ref={imageViewerRef} />
    </>
  );
}
