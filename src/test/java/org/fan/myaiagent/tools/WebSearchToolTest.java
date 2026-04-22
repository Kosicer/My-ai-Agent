package org.fan.myaiagent.tools;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author kosicer
 * @version 1.0.0
 */
@SpringBootTest
@ActiveProfiles("local")
class WebSearchToolTest {

    @Value("${search-api.api-key}")
    private String apiKey;

    @Test
    void searchWeb() {
        WebSearchTool tool = new WebSearchTool(apiKey);
        String query = "哔哩哔哩";
        String result = tool.searchWeb(query);
        Assertions.assertNotNull(result);

    }
}