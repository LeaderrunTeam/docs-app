---
title: 对接指南
date: 2024-09-01
author: 赖钻
sequence: 1
description: 接口交互通用说明，涵盖请求规范、签名生成、回执通知与重试规则。对接前请阅读本文档
category: 接入准备
---

## 接口规则说明

所有`API`请求必须使用`HTTPS`；不得忽略服务器证书验证错误，以避免被恶意劫持。

### 数据格式

消息体使用 [JSON](https://www.json.org/) 作为数据交换格式；除图片上传 API 外，请求须设置以下 HTTP 头部

```txt
Content-Type: application/json
Accept: application/json
```

> [!tip]提示
> API 应答可能包含客户传入的数据，即未经检查的用户输入内容。为避免 XSS（Cross-site scripting）攻击，调用方应在使用应答数据前按实际场景做适当转义或过滤。

### 参数兼容性

- 请求是否成功，与请求参数的顺序无关
- 请求是否成功，与请求 JSON 中的键值对出现的顺序无关
- 处理应答时，不应假设应答 JSON 中的键值对出现的顺序
- 当请求或应答中的 JSON 键值对的值为空（null）时，可以省略
- 文档中所有标记为 Y 表示必填、N 非必填、O 条件必填

### 字符集

仅支持 UTF-8 字符编码的子集：使用一至三个字节编码的字符；不支持 Unicode 辅助平面中四至六字节编码的字符。

### 日期格式

所有日期对象均使用 [ISO 8601](https://datatracker.ietf.org/doc/html/rfc3339) 定义的格式。

示例:

```txt
yyyy-MM-DDTHH:mm:ss.SSSZ
yyyy-MM-DDTHH:mm:ssZ
yyyy-MM-DDTHH:mm:ss.SSS+08:00
yyyy-MM-DDTHH:mm:ss+08:00
```

### 请求的唯一标识

立航为每个接收到的请求分配唯一标识，并放在应答的 HTTP 头`X-Request-Id`中。需要立航协助时，请提供该标识，以便定位具体请求。

### 错误信息

立航系统使用 HTTP 状态码来表示请求处理的结果。

- 处理成功且有应答消息体时返回 200，无应答消息体时返回 204；
- 请求已被接受等待处理时返回 202；
- 请求处理失败（如缺少必要入参、订单操作不规范等）时，返回 4xx 范围内的错误码；
- 立航系统侧发生服务系统错误时，返回 500/501/503 状态码。

### 错误码和错误提示

请求处理失败时，除 HTTP 状态码外，API 还会在消息体中返回错误响应，说明具体错误原因。

- status：详细错误码；
- message：错误描述，用可读文字说明错误原因；
- requestId：请求的唯一标识
- errors：请求参数不符合接口要求或业务操作不规范（HTTP 状态码为`400`或`status`详细错误码为`4000`）时返回
- errors.danger: 是否为严重错误。值为`true`时立航系统拒绝处理该请求；`errors.errors[x].type`中任一项为`DANGER`时，该值为`true`
- errors.errors: 错误明细列表
- errors.errors.field: 错误参数的位置或变量名
- errors.errors.message: 具体错误原因
- errors.errors.type: 错误类型，取值：`WARNING || DANGER`。`WARNING`表示请求中存在警告内容，可选择忽略警告继续提交，立航系统会处理该请求；`DANGER`表示请求存在致命错误，必须修复后才能重新请求，立航系统会拒绝所有`DANGER`请求。**注意：接口对接暂不返回`WARNING`值**，如需开通请联系立航客服。
- errors.warningId: 忽略`WARNING`警告继续操作时使用的请求 ID。需要忽略警告让立航系统继续处理请求时，在请求头中设置`X-Validation-Warning-Id`，值为`errors.warningId`

Example:

```json
{
  "status": 4000,
  "message": "无效请求",
  "requestId": "8c606389-58b4-4d43-9a86-5a58592b46b2",
  "errors": {
    "success": false,
    "danger": true,
    "errors": [
      {
        "field": "commodityList[1].grossWeight",
        "message": "商品明细第 2 行，毛重不能为空",
        "type": "DANGER"
      }
    ],
    "warningId": "0546d52065c049f99ed1c5b37cd5700c"
  }
}
```

### User Agent

HTTP 协议要求客户端在每次请求中通过 HTTP 头`User-Agent`标识自己。调用方可选用以下两种方式之一：

1. 使用 HTTP 客户端默认的`User-Agent`。
2. 遵循 HTTP 协议，使用自身系统和应用的名称、版本等信息组成独有的`User-Agent`。

未携带或携带错误`User-Agent`的请求可能被立航系统拒绝处理。

### HTTP 状态码

常见的 HTTP 状态码见下表。

| 状态码                    | 错误类型                                                          | 一般的解决方案                                                                                                                                     |
| ------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 200 - OK                  | 处理成功<br/>Successfully processed                               | /                                                                                                                                                  |
| 204 - No Content          | 处理成功，无返回 Body<br/>Successfully processed, no return body  | /                                                                                                                                                  |
| 400 - Bad Request         | 协议或者参数非法<br/>Protocol or parameter is invalid             | 按响应错误明细检查请求<br/>Check the request against the error details returned                                                                |
| 401 - Unauthorized        | 签名验证失败<br/>Signature verification failed                    | 核对签名参数、方法与算法要求<br/>Check signature parameters, method, and algorithm requirements                                               |
| 403 - Forbidden           | 权限异常<br/>Permission issue                                     | 联系产品或商务开通客户号权限<br/>Contact product or business to enable permissions for the customer number                                       |
| 404 - Not Found           | 请求的资源不存在<br/>The requested resource does not exist        | 核对查询 ID 与请求 URL<br/>Verify the query ID and request URL                                                                                     |
| 406 - Not Acceptable      | 不接受的请求<br/>Unacceptable request                             | 检查请求随机串是否重复<br/>Check whether the request random string is duplicated                                                                   |
| 429 - Too Many Requests   | 请求超过频率限制<br/>Exceeded frequency limit                     | 降低请求频率后重试<br/>Lower the request frequency and retry                                                                                       |
| 500 - Server Error        | 系统错误<br/>System error                                         | 按接口错误指引重试<br/>Retry according to the interface error guidance                                                                            |
| 502 - Bad Gateway         | 服务下线，暂时不可用<br/>Service offline, temporarily unavailable | 稍后重试<br/>Try again later                                                                                                                       |
| 503 - Service Unavailable | 服务不可用，过载保护<br/>Service unavailable, overload protection | 稍后重试<br/>Try again later                                                                                                                       |

### 签名

立航系统通过验证签名校验请求真实性和数据完整性。

#### 请求签名

客户需使用自身私钥对 API URL、消息体等关键数据组合做 SHA-256 with RSA 签名，并通过 HTTP 头`Authorization`传递签名信息，具体说明见[签名生成指南](#签名生成指南)。未携带签名或签名验证不通过的请求不会被执行，并返回`401 Unauthorized`。

#### 回调签名 {#callback}

立航系统按客户要求推送回执数据。如无特殊要求，立航系统**不会对回执内容进行任何加密处理**。

#### 签名生成指南

立航系统要求客户对请求签名，并在收到请求后验证签名。签名验证不通过时，立航系统拒绝处理请求，并返回`401 Unauthorized`。

- 准备
  立航为每个对接客户提供一个`客户代码`和一个`秘钥`，**客户代码分发之后不能更改**，秘钥可以修改，且每个对接阶段的秘钥必须保持唯一

- 构造签名(construct a signature string)

  客户技术开发人员需按本文档约定的规则构造签名串，立航系统会使用相同方式构造签名串。签名串构造错误会导致签名验证不通过。签名串格式如下。

  签名串共五行，每行一个参数。每行（包括最后一行）均以`\n`（换行符，ASCII 编码值为 0x0A）结束；如果参数本身以`\n`结束，也需再附加一个`\n`。

  ```txt
  HTTP请求方法\n
  URL\n
  请求时间戳\n
  请求随机串\n
  请求报文主体\n
  ```

  ```txt
  HTTP request method\n
  URL\n
  timestamp\n
  random string\n
  request body\n
  ```

  以查询一条`Booking`数据为例

  1. 获取 HTTP 请求方法（如 GET、POST）

     ```txt
     GET
     ```

  2. 获取请求的绝对 URL，去除域名部分，得到参与签名的 URL。有查询参数时，URL 末尾需附加`?`及对应的查询字符串。

     ```txt
     # 实际的Booking查询接口已接口文档为主，这里只是案例
     /v2/inbound/booking
     ```

  3. 获取发起请求时的系统当前时间戳，即格林威治时间 1970 年 01 月 01 日 00 时 00 分 00 秒（北京时间 1970 年 01 月 01 日 08 时 00 分 00 秒）起至当前的总秒数，作为请求时间戳。立航系统会拒绝处理很久之前发起的请求，客户需保持自身系统时间准确

     ```txt
     1696087048
     ```

  4. 生成请求随机串，长度不能超过 32 位字符。

     ```txt
     B2D10AED95615BE20E8F53C87EC5F7C3
     ```

  5. 获取请求报文主体（request body）

     - 请求方法为 GET 时，请求体为空。

     - 请求方法为 POST 或 PUT 时，使用实际发送的 JSON 报文。

     - 图片或文件上传 API 使用 meta 对应的 JSON 报文。

  6. 按前述规则构造的请求签名串为

     ```txt
     GET\n
     /api/om/v1/booking/query\n
     1696087048\n
     B2D10AED95615BE20E8F53C87EC5F7C3\n
     \n
     ```

  7. 绝大多数编程语言提供的签名函数支持对签名数据签名。建议调用此类函数，使用客户私钥对待签名串进行 SHA256 with RSA 签名，并对签名结果进行 Base64 编码得到签名值。

     Java 示例代码

     ```java
     import java.io.ByteArrayOutputStream;
     import java.io.IOException;
     import java.io.InputStream;
     import java.nio.charset.StandardCharsets;
     import java.security.*;
     import java.security.interfaces.RSAPrivateKey;
     import java.security.interfaces.RSAPublicKey;
     import java.security.spec.InvalidKeySpecException;
     import java.security.spec.PKCS8EncodedKeySpec;
     import java.security.spec.X509EncodedKeySpec;
     import java.util.Base64;
     import org.springframework.util.StringUtils;

     public class SignUtil {

         public record SignKey(RSAPublicKey publicKey, RSAPrivateKey privateKey) {}

         /**
          * 生成没有加密的密钥对
          * @return 公钥和私钥
          */
         public static SignKey createKey() throws Exception {
             KeyPairGenerator keyPairGen = KeyPairGenerator.getInstance("RSA");
             keyPairGen.initialize(2048);
             KeyPair keyPair = keyPairGen.generateKeyPair();
             RSAPublicKey publicKey = (RSAPublicKey) keyPair.getPublic();
             RSAPrivateKey privateKey = (RSAPrivateKey) keyPair.getPrivate();
             return new SignKey(publicKey, privateKey);
         }

         /**
          * 签名
          * @param algorithm 签名类型
          * @param privateKey  私钥
          * @param body 明文
          */
         public static String sign(String algorithm, PrivateKey privateKey, String body)
                 throws NoSuchAlgorithmException, SignatureException, InvalidKeyException {
             MessageDigest messageDigest = MessageDigest.getInstance("SHA-256");
             messageDigest.update(body.getBytes(StandardCharsets.UTF_8));
             byte[] digest = messageDigest.digest();

             Signature Sign = Signature.getInstance(algorithm);
             Sign.initSign(privateKey);
             Sign.update(digest);
             return Base64.getEncoder().encodeToString(Sign.sign());
         }

         /**
          * 验签
          * @param algorithm 签名类型
          * @param publicKey 公钥
          * @param body 明文
          * @param signed 签名
          */
         public static boolean verifySign(String algorithm, PublicKey publicKey, String body, String signed)
                 throws NoSuchAlgorithmException, InvalidKeyException, SignatureException {
             MessageDigest messageDigest = MessageDigest.getInstance("SHA-256");
             messageDigest.update(body.getBytes(StandardCharsets.UTF_8));
             byte[] digest = messageDigest.digest();
             Signature verifySign = Signature.getInstance(algorithm);
             verifySign.initVerify(publicKey);
             verifySign.update(digest);
             return verifySign.verify(Base64.getDecoder().decode(signed.getBytes(StandardCharsets.UTF_8)));
         }

         public static PrivateKey loadPrivateKey(InputStream inputStream)
                 throws IOException, NoSuchAlgorithmException, InvalidKeySpecException {
             ByteArrayOutputStream array = new ByteArrayOutputStream();
             byte[] buffer = new byte[1024];
             int length;
             while ((length = inputStream.read(buffer)) != -1) {
                 array.write(buffer, 0, length);
             }
             return loadPrivateKey(array.toString(StandardCharsets.UTF_8));
         }

         public static PrivateKey loadPrivateKey(String privateKey)
                 throws NoSuchAlgorithmException, InvalidKeySpecException {
             String newPk = StringUtils.replace(privateKey, "-----BEGIN PRIVATE KEY-----", "");
             newPk = StringUtils.replace(newPk, "-----END PRIVATE KEY-----", "");
             newPk = StringUtils.replace(newPk, "\\s+", "");

             KeyFactory kf = KeyFactory.getInstance("RSA");
             return kf.generatePrivate(new PKCS8EncodedKeySpec(Base64.getDecoder().decode(newPk)));
         }

         public static PublicKey loadPublicKey(String publicKey) throws NoSuchAlgorithmException, InvalidKeySpecException {
             String newPk = StringUtils.replace(publicKey, "-----BEGIN PUBLIC KEY-----", "");
             newPk = StringUtils.replace(newPk, "-----END PUBLIC KEY-----", "");
             newPk = StringUtils.replace(newPk, "\\s+", "");

             KeyFactory kf = KeyFactory.getInstance("RSA");
             return kf.generatePublic(new X509EncodedKeySpec(Base64.getDecoder().decode(newPk)));
         }

             public static void main(String[] args) throws Exception {
                 SignUtil.SignKey key = SignUtil.createKey();
                 RSAPrivateKey rsaPrivateKey = key.privateKey();
                 RSAPublicKey rsaPublicKey = key.publicKey();

              //   ================= or =======================


             PublicKey rsaPublicKey = SignUtil.loadPublicKey(
              "you public key");

             PrivateKey rsaPrivateKey = SignUtil.loadPrivateKey(
                     "you private key");

             String body = "signature test";
             String sign = SignUtil.sign("SHA256withRSA", rsaPrivateKey, body);

             Assert.isTrue(SignUtil.verifySign("SHA256withRSA", rsaPublicKey, body, sign), "signature not match");
         }
     }
     ```

     Spring 框架测试样例

     ```java
     @Autowired
     private RestTemplate restTemplate;

         String buildMessage(String method, String url, long timestamp, String nonceStr, String body) {
             return method + "\n" + url + "\n" + timestamp + "\n" + nonceStr + "\n" + body + "\n";
         }

         String getToken(String method, String url, String body, String schema, String privateKey) {
             String nonceStr = RandomStringUtils.randomAlphanumeric(16);
             long timestamp = System.currentTimeMillis() / 1000;
             String message = buildMessage(method, url, timestamp, nonceStr, body);
             String sign = SignUtil.sign(schema, SignUtil.loadPrivateKey(privateKey), message);
             return "customer_code=\"" + your_customer_code + "\","
                     + "nonce_str=\"" + nonceStr + "\","
                     + "timestamp=\"" + timestamp + "\","
                     + "signature=\"" + sign + "\"";
         }

     @Test
     public void testSign() {
          	TestBody testBody = new TestBody();
             testBody.setPassword("111111");
             testBody.setUsername("张三");
             HttpHeaders headers = new HttpHeaders();
             headers.setContentType(MediaType.APPLICATION_JSON);
             headers.setAccept(List.of(MediaType.APPLICATION_JSON));

             String body = new ObjectMapper().writeValueAsString(testBody);
             String method = "POST";
             String url = "/xxx/xxx/xx/xxx";
             String schema = "SHA256withRSA";
             headers.add("Authorization", schema + " " + getToken(method, url, body, schema, "you private key"));
             HttpEntity<TestBody> testBodyHttpEntity = new HttpEntity<>(testBody, headers);

           	 ResponseEntity<Void> response =  restTemplate.postForEntity(
                     "http://127.0.0.1:8080" + url, testBodyHttpEntity, Void.class);
         	assertTrue(response.getStatusCode().is2xxSuccessful(), "request success")
     }
     ```

  8. 设置 HTTP 头（Setting HTTP Headers）

     立航系统要求通过 HTTP 头`Authorization`传递签名。`Authorization`由认证类型和签名信息两部分组成。

     ```bash
     Authorization: 认证类型 签名信息
     ```

     具体组成为：

     - 认证类型，目前为 SHA256withRSA
     - 签名信息
       - 客户代码 customer_code，由立航提供
       - 请求随机串 nonce_str
       - 时间戳 timestamp
       - 签名值 signature

     `Authorization`头示例如下：（示例可能因排版换行，实际数据应在一行）

     ```txt
     Authorization: SHA256withRSA customer_code="LH",nonce_str="B2D10AED95615BE20E8F53C87EC5F7C3",signature="xxxx",timestamp="1696087048"
     ```

## 回执通知 

需要推送回执时，立航系统将业务数据通知给客户系统：以`POST`方法访问客户系统的通知`URL`，通知数据以`JSON`格式通过请求主体（`BODY`）传输。

> 后台通知交互中，立航系统收到非成功([Successful 2xx](https://datatracker.ietf.org/doc/html/rfc7231#section-6.3)))应答或请求超时，即认为通知失败，并按一定策略定期重发通知以尽可能提高成功率，但不保证通知最终成功。

> 同一通知可能多次发送给客户系统，客户系统必须能正确处理重复通知。收到通知时，先检查对应业务数据的状态，判断该通知是否已处理：未处理则处理，已处理则直接返回成功。在检查和处理业务数据前，需使用数据锁做并发控制，避免函数重入导致数据混乱。

### 通知规则 {#retry-rule}

立航系统最多发起七次通知。业务信息达到通知条件时，立航系统会立即通知客户系统；收到成功([Successful 2xx](https://datatracker.ietf.org/doc/html/rfc7231#section-6.3))响应后不再重试。剩余六次通知的时间间隔为：30s、1m、5m、10m、30m、1h

### 安全

参见[回调签名](#callback)
