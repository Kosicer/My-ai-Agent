package org.fan.myaiagent.tools;

import cn.hutool.extra.mail.MailAccount;
import cn.hutool.extra.mail.MailUtil;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;

public class MailSendTool {

   private final MailAccount account;

   public MailSendTool(String host, int port, String from, String pass) {
       account = new MailAccount();
       account.setHost(host);
       account.setPort(port);
       account.setAuth(true);
       account.setFrom(from);
       account.setPass(pass);
       account.setSslEnable(true);    // QQ 邮箱必须开启 SSL
   }

   /**
    * @param to 收件人邮箱
    * @param subject 邮件标题
    * @param content 邮件正文，可为 HTML
    * @param html 是否为html格式
    */
   @Tool(description = "Send email to a user with subject and content.")
   public String sendMail(@ToolParam(description = "Email address to send to.") String to,
                          @ToolParam(description = "Email subject") String subject,
                          @ToolParam(description = "Email content") String content,
                          @ToolParam(description = "If the content is .html style") boolean html) {
       try {
           MailUtil.send(account, to, subject, content, html);
           return "邮件发送成功 -> " + to;
       } catch (Exception e) {
           return "邮件发送失败：" + e.getMessage();
       }
   }
}
