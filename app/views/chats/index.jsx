import React from "react";
import styles from "@stylesheets/Chat.module.css";
import { useContent } from "@thoughtbot/superglue";
import { Layout } from "@components";
import { Activity, Lock } from "@components/Icons";
import Pagination from "@components/Pagination";

export default function ChatsIndex() {
  const { currentUser, chats } = useContent();

  return (
    <Layout>
      {currentUser && (
        <a href="/chats/new" className={styles.createChatLink} data-sg-visit>
          Create Chat
        </a>
      )}
      <div className={styles.pagination}>
        <Pagination pages={chats.pages} />
      </div>
      <ul className={styles.chatList}>
        {chats.data.map((chat) => (
          <li key={chat.pub_id}>
            <h2>
              {chat.name}{" "}
              <div className={styles.chatDetails}>
                <a
                  href={`/chats/${chat.pub_id}/users`}
                  className={styles.userCountBadge}
                  data-sg-visit
                >
                  {chat.users_count} Users
                </a>{" "}
                <span className={styles.messageCountBadge}>
                  {chat.messages_count} Messages
                </span>{" "}
                <span className={styles.activityBadge}>
                  <Activity /> {chat.updated}
                </span>{" "}
                {chat.private && <Lock />}
              </div>
            </h2>
            <a
              href={`/chats/${chat.pub_id}`}
              className={styles.enterChatLink}
              title={`Ènter${chat.private ? " private" : ""} chat`}
              data-sg-visit
            >
              Enter
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.pagination}>
        <Pagination pages={chats.pages} />
      </div>
    </Layout>
  );
}
