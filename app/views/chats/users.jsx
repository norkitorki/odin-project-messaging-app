import React from "react";
import styles from "@stylesheets/Chat.module.css";
import { useContent } from "@thoughtbot/superglue";
import { Layout } from "@components";
import Avatar from "@components/Avatar";
import { UserBlockForm } from "@components/Forms";
import Pagination from "@components/Pagination";

export default function UsersIndex() {
  const { currentUser, users, blockedUsers, chat, forms } = useContent();

  const userIsAdmin = currentUser?.pub_id === chat.admin.pub_id;

  const UserList = ({ users, blockForm, unblock }) => {
    return users.map((user) => (
      <li key={user.pub_id}>
        <a href={`/users/${user.pub_id}`} data-sg-visit>
          <div className={styles.userImage}>
            <Avatar avatar={user.avatar} width={35} />
          </div>
          {user.username}{" "}
          {chat.admin.pub_id === user.pub_id && (
            <span className={styles.adminBadge}>Admin</span>
          )}
        </a>
        {userIsAdmin && currentUser.pub_id !== user.pub_id && (
          <UserBlockForm
            form={blockForm}
            userId={user.pub_id}
            unblock={unblock}
          />
        )}
      </li>
    ));
  };

  return (
    <Layout>
      <div className={styles.userLists}>
        <div>
          <h2>
            Users({users.pages.totalCount}) of{" "}
            <a
              href={`/chats/${chat.pub_id}`}
              className={styles.chatLink}
              data-sg-visit
            >
              {chat.name}
            </a>
          </h2>
          <Pagination pages={users.pages} />
          <ul className={styles.userList}>
            <UserList users={users.data} blockForm={forms.addBlockForm} />
          </ul>
        </div>
        {blockedUsers.pages.totalCount > 0 && (
          <div className={styles.blockedUsers}>
            <h3>Blocked Users({blockedUsers.pages.totalCount})</h3>
            <Pagination pages={blockedUsers.pages} />
            <ul className={styles.userList}>
              <UserList
                users={blockedUsers.data}
                blockForm={forms.removeBlockForm}
                unblock={true}
              />
            </ul>
          </div>
        )}
      </div>
    </Layout>
  );
}
