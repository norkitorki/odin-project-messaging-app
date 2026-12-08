const addMessageForm = {
  inputs: {
    chatId: {
      defaultValue: "",
      name: "chat_id",
      autoComplete: "off",
      type: "hidden",
    },
    parentId: {
      name: "message[parent_id]",
      autoComplete: "off",
      type: "hidden",
    },
    value: {
      name: "message[value]",
      autoFocus: true,
      id: "value",
      type: "textarea",
    },
    images: {
      name: "message[images][]",
      multiple: true,
      accept: "image/png,image/jpeg",
      type: "file",
      id: "images",
    },
    submit: {
      name: "commit",
      text: "Send",
      type: "submit",
    },
  },
  form: {
    action: "/messages/add",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const chatRequestForm = {
  users: [],
  inputs: {
    chatId: {
      defaultValue: "",
      name: "chat_id",
      autoComplete: "off",
      type: "hidden",
    },
    requestType: {
      name: "request_type",
      defaultValue: "chat",
      autoComplete: "off",
      type: "hidden",
    },
    receiver: {
      type: "text",
      name: "receiver",
      id: "receiver",
    },
    submit: {
      name: "commit",
      text: "Invite To Chat",
      type: "submit",
    },
  },
  form: {
    action: "/requests/add",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const deleteChatForm = {
  inputs: {
    chatId: {
      defaultValue: "",
      name: "chat_id",
      autoComplete: "off",
      type: "hidden",
    },
    submit: {
      name: "commit",
      text: "Delete Chat",
      type: "submit",
    },
  },
  extras: {
    method: {
      name: "_method",
      type: "hidden",
      defaultValue: "delete",
      autoComplete: "off",
    },
  },
  form: {
    action: "/chats/delete",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const deleteMessageForm = {
  inputs: {
    messageId: {
      name: "message_id",
      autoComplete: "off",
      type: "hidden",
    },
  },
  extras: {
    method: {
      name: "_method",
      type: "hidden",
      defaultValue: "patch",
      autoComplete: "off",
    },
  },
  form: {
    action: "/messages/update",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const editChatForm = {
  inputs: {
    chatId: {
      name: "chat_id",
      defaultValue: "c_51uduo9t",
      autoComplete: "off",
      type: "hidden",
    },
    name: {
      name: "chat[name]",
      defaultValue: "Test Chat",
      type: "text",
      id: "name",
    },
    submit: {
      name: "commit",
      text: "Update Chat",
      type: "submit",
    },
  },
  extras: {
    method: {
      name: "_method",
      type: "hidden",
      defaultValue: "patch",
      autoComplete: "off",
    },
  },
  form: {
    action: "/chats/update",
    acceptCharset: "UTF-8",
    method: "post",
  },
  errors: {},
};

const editMessageForm = {
  inputs: {
    messageId: {
      name: "message_id",
      autoComplete: "off",
      type: "hidden",
    },
    value: {
      name: "message[value]",
      id: "edit_value",
      type: "textarea",
    },
    images: {
      name: "message[images][]",
      type: "checkbox",
      value: "1",
      defaultChecked: false,
      uncheckedValue: "0",
      includeHidden: true,
    },
    submit: {
      name: "commit",
      text: "Update Message",
      type: "submit",
    },
  },
  extras: {
    method: {
      name: "_method",
      type: "hidden",
      defaultValue: "patch",
      autoComplete: "off",
    },
  },
  form: {
    action: "/messages/update",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const joinChatForm = {
  inputs: {
    chatId: {
      defaultValue: "",
      name: "chat_id",
      autoComplete: "off",
      type: "hidden",
    },
    submit: {
      name: "commit",
      text: "Join",
      type: "submit",
    },
  },
  form: {
    action: "/chat/join",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const leaveChatForm = {
  inputs: {
    chatId: {
      defaultValue: "",
      name: "chat_id",
      autoComplete: "off",
      type: "hidden",
    },
    submit: {
      name: "commit",
      text: "Leave Chat",
      type: "submit",
    },
  },
  extras: {
    method: {
      name: "_method",
      type: "hidden",
      defaultValue: "delete",
      autoComplete: "off",
    },
  },
  form: {
    action: "/chat/leave",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

const signOutForm = {
  inputs: {},
  extras: {
    method: {
      name: "_method",
      type: "hidden",
      defaultValue: "delete",
      autoComplete: "off",
    },
  },
  form: {
    action: "/signout",
    acceptCharset: "UTF-8",
    method: "post",
  },
};

export {
  addMessageForm,
  chatRequestForm,
  deleteChatForm,
  deleteMessageForm,
  editChatForm,
  editMessageForm,
  joinChatForm,
  leaveChatForm,
  signOutForm,
};
