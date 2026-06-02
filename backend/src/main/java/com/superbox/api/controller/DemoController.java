package com.superbox.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@RestController
public class DemoController {

    /**
     * General Healthcheck API
     */
    @GetMapping("/")
    public Map<String, Object> index() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "healthy");
        response.put("service", "Super Toolbox Java API");
        response.put("timestamp", System.currentTimeMillis() / 1000);
        response.put("info", "Spring Boot 后端服务已成功启动！");
        return response;
    }

    /**
     * Demo Hello API (Used by tools/demo-tool/)
     */
    @GetMapping("/api/hello")
    public Map<String, Object> helloApi(@RequestParam(value = "name", defaultValue = "World") String name) {
        Map<String, Object> response = new HashMap<>();
        response.put("code", 200);
        response.put("message", "Hello, " + name + "! 恭喜您，Java 后端服务成功联通！");

        Map<String, Object> data = new HashMap<>();
        data.put("received_name", name);
        
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        data.put("server_time", sdf.format(new Date()));
        data.put("status", "success");
        data.put("tips", "此消息是由 Java backend 中的 DemoController.java 发出的响应。您可以直接修改或添加 Controller，快速为您自己的工具提供强大的后端支持！");
        
        response.put("data", data);
        return response;
    }
}
