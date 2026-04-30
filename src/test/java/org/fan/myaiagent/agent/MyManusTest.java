package org.fan.myaiagent.agent;

import jakarta.annotation.Resource;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author kosicer
 * @version 1.0.0
 */
@SpringBootTest
class MyManusTest {
    @Resource
    private MyManus myManus;
    @Test
    public void run() {
        String userPrompt ="""
                我的另一半居住在郑州市金水区，请帮我找到 5 公里内合适的约会地点，
                并结合一些网络图片，制定一份详细的约会计划，
                并以 MarkDown 格式输出""";
        String answer = myManus.run(userPrompt);
        Assertions.assertNotNull(answer);
    }

}