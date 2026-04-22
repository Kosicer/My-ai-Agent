package org.fan.myaiagent.demo.invoke;

import cn.hutool.http.HttpRequest;
import cn.hutool.http.HttpResponse;
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;

public class HttpAiInvoke {

    public static void main(String[] args) {
        // 从环境变量或配置文件中获取 API Key
        String apiKey = TestApiKey.API_KEY;
        if (apiKey == null || apiKey.isEmpty()) {
            throw new IllegalArgumentException("DASHSCOPE_API_KEY 环境变量未设置");
        }

        String url = "https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation";

        // 构建请求体 JSON
        JSONObject requestBody = new JSONObject();
        requestBody.set("model", "qwen-plus");

        JSONObject input = new JSONObject();
        JSONObject[] messages = new JSONObject[2];

        // 系统消息
        JSONObject systemMsg = new JSONObject();
        systemMsg.set("role", "system");
        systemMsg.set("content", "You are a helpful assistant.");
        messages[0] = systemMsg;

        // 用户消息
        JSONObject userMsg = new JSONObject();
        userMsg.set("role", "user");
        userMsg.set("content", "你是谁？");
        messages[1] = userMsg;

        input.set("messages", messages);
        requestBody.set("input", input);

        JSONObject parameters = new JSONObject();
        parameters.set("result_format", "message");
        requestBody.set("parameters", parameters);

        // 发送 POST 请求
        try (HttpResponse response = HttpRequest.post(url)
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .body(requestBody.toString())
                .timeout(30000) // 设置超时时间30秒
                .execute()) {

            if (response.isOk()) {
                String responseBody = response.body();
                JSONObject jsonResponse = JSONUtil.parseObj(responseBody);
                System.out.println("响应结果：" + jsonResponse.toStringPretty());

                // 解析输出内容（根据实际响应结构调整）
                if (jsonResponse.containsKey("output")) {
                    JSONObject output = jsonResponse.getJSONObject("output");
                    if (output.containsKey("choices")) {
                        // 根据实际响应结构提取消息内容
                        // 示例格式可能有所不同
                        System.out.println("AI回复：" + output.getByPath("choices[0].message.content"));
                    }
                }
            } else {
                System.err.println("请求失败，状态码：" + response.getStatus());
                System.err.println("错误信息：" + response.body());
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}