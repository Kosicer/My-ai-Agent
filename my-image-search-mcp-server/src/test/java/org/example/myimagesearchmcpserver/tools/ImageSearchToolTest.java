package org.example.myimagesearchmcpserver.tools;

import jakarta.annotation.Resource;
import org.example.myimagesearchmcpserver.tools.ImageSearchTool;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class ImageSearchToolTest {

    @Resource
    private ImageSearchTool imageSearchTool;

    @Test
    void searchImage() {
        String result = imageSearchTool.searchImage("fruit");
        Assertions.assertNotNull(result);
    }
}