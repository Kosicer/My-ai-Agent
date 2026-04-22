package org.fan.myaiagent.demo.invoke;

import dev.langchain4j.community.model.dashscope.QwenChatModel;
import dev.langchain4j.data.message.ChatMessage;
import dev.langchain4j.model.chat.ChatLanguageModel;

public class LangChainAiInvoke {

    public static void main(String[] args) {
        ChatLanguageModel chatModel = QwenChatModel.builder().apiKey(TestApiKey.API_KEY).modelName("qwen3-max").build();
        String chat = chatModel.chat("我想学java agent");
        System.out.println(chat);
    }

}