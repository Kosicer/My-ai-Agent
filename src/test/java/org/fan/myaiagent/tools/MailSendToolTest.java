package org.fan.myaiagent.tools;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author kosicer
 * @version 1.0.0
 */
@SpringBootTest
class MailSendToolTest {
    @Value("${mail.host}")
    private String host;
    @Value("${mail.port}")
    private int port;
    @Value("${mail.from}")
    private String from;
    @Value("${mail.pass}")
    private String pass;

    @Test
    void sendMail() {
        String message = "Hello World!";
        String string = new MailSendTool(host, port, from, pass)
                .sendMail("2768543172@qq.com", "Test", message, false);
        Assertions.assertNotNull(string);
    }
}