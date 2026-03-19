import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import NavbarMessages from "./NavbarMessages";
import MessageSidebar from "./MessageSidebar";
import ChatWindow from "./ChatWindow";

const MessageCenterPage = () => {
  const { t } = useTranslation();
  // Chat data array
  const conversations = [
    {
      id: 1,
      title: t("messages.sample_conversations.c1.title"),
      client: t("messages.sample_conversations.c1.client"),
      status: t("messages.active_conversation"),
      msg: t("messages.sample_conversations.c1.msg"),
      time: "10:42 AM",
    },
    {
      id: 2,
      title: t("messages.sample_conversations.c2.title"),
      client: t("messages.sample_conversations.c2.client"),
      status: t("messages.pending"),
      msg: t("messages.sample_conversations.c2.msg"),
      time: "09:15 AM",
    },
    {
      id: 3,
      title: t("messages.sample_conversations.c3.title"),
      client: t("messages.sample_conversations.c3.client"),
      status: t("messages.paused"),
      msg: t("messages.sample_conversations.c3.msg"),
      time: t("messages.yesterday"),
    },
  ];

  // Selection states
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [showChatMobile, setShowChatMobile] = useState(false);

  const handleChatSelect = (chat) => {
    setSelectedChat(chat);
    setShowChatMobile(true);
  };

  return (
    <div className="h-screen bg-[#060B15] flex flex-col font-sans text-white overflow-hidden">
      <NavbarMessages />

      <div className="flex flex-1 overflow-hidden relative">
        <aside
          className={`${showChatMobile ? "hidden md:flex" : "flex"} w-full md:w-[350px] lg:w-[400px] border-r border-gray-800/50 bg-[#0B1221]/20`}
        >
          <MessageSidebar
            conversations={conversations}
            activeId={selectedChat.id}
            onSelectChat={handleChatSelect}
          />
        </aside>

        <main
          className={`${showChatMobile ? "flex" : "hidden md:flex"} flex-1 flex-col`}
        >
          <ChatWindow
            chatData={selectedChat}
            onBack={() => setShowChatMobile(false)}
          />
        </main>
      </div>
    </div>
  );
};

export default MessageCenterPage;
