package org.fan.myaiagent.tools;

import org.junit.jupiter.api.Test;

import java.io.File;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author kosicer
 * @version 1.0.0
 */
class ResourceDownloadToolTest {

    @Test
    void downloadResource() {
        ResourceDownloadTool tool = new ResourceDownloadTool();
        String url = "https://www.baidu.com/img/flexible/logo/pc/result.png";
        String fileName = "baidu.png";
        tool.downloadResource(url, fileName);
        assertTrue(new File(fileName).exists());
    }
}