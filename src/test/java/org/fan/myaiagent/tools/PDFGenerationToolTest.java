package org.fan.myaiagent.tools;

import org.junit.jupiter.api.Test;

import java.io.File;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author kosicer
 * @version 1.0.0
 */
class PDFGenerationToolTest {

    @Test
    void generatePDF() {
        PDFGenerationTool tool = new PDFGenerationTool();
        String fileName = "test.pdf";
        String content = "This is a test PDF content.";
        tool.generatePDF(fileName, content);
        assertTrue(new File(fileName).exists());
    }
}