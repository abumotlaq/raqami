// OpenAPI description of the API, shown by Swagger UI at /api/docs.
// Keep it in step with the routes in src/routes.

type Json = Record<string, unknown>;

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const json = (schema: Json) => ({ "application/json": { schema } });

const ok = (description: string, schema?: Json) =>
  schema ? { description, content: json(schema) } : { description };
const error = (description: string) => ({ description, content: json(ref("Error")) });

const paginated = (item: Json) => ({
  type: "object",
  properties: { data: { type: "array", items: item }, meta: ref("PaginationMeta") },
});

const idParam = (name: string, description: string) => ({
  name,
  in: "path",
  required: true,
  description,
  schema: { type: "string", example: "1" },
});

const pageParams = [
  { name: "page", in: "query", schema: { type: "integer", default: 1, minimum: 1 } },
  { name: "per_page", in: "query", schema: { type: "integer", default: 12, minimum: 1, maximum: 100 } },
];
const productFilters = [
  { name: "search", in: "query", description: "مطابقة جزء من عنوان المنتج.", schema: { type: "string" } },
  { name: "category", in: "query", description: "اسم التصنيف مطابقًا تمامًا.", schema: { type: "string" } },
  ...pageParams,
];

const secured = [{ cookieAuth: [] }];
const unauthenticated = error("`UNAUTHENTICATED` — رمز الجلسة مفقود أو غير صالح أو منتهي الصلاحية أو تم تسجيل الخروج منه.");
const adminOnly = error("`ADMIN_ONLY` — المستخدم ليس مشرفًا.");
const validation = error("`VALIDATION_FAILED` — الخريطة `errors` تربط كل حقل برسائل الأخطاء.");

const productInput = {
  type: "object",
  properties: {
    title: { type: "string", example: "Web Development Basics" },
    category: { type: "string", example: "E-Books" },
    price: { type: "string", example: "12.00", description: 'نص عشري أو رقم، مثل "9.00" أو 9.' },
    description: { type: "string" },
    imageUrl: { type: "string", format: "uri" },
    isActive: { type: "boolean", default: true },
  },
};

export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "واجهة رَقْمي البرمجية",
    version: "1.0.0",
    description:
      "واجهة برمجية لمنصة رَقْمي للتجارة الإلكترونية بالمنتجات الرقمية. " +
      "المعرّفات نصوص، والأسعار نصوص عشرية مثل `9.00`، والتواريخ بتنسيق ISO 8601. " +
      "لكل خطأ الشكل `{ code, message, errors }`.",
  },
  servers: [{ url: "/api/v1" }],
  tags: [
    { name: "المصادقة" },
    { name: "المنتجات" },
    { name: "السلة" },
    { name: "الطلبات" },
    { name: "المكتبة" },
    { name: "الإدارة" },
  ],
  components: {
    securitySchemes: {
      cookieAuth: { type: "apiKey", in: "cookie", name: "token" },
    },
    schemas: {
      Error: {
        type: "object",
        properties: {
          code: { type: "string", example: "VALIDATION_FAILED" },
          message: { type: "string" },
          errors: {
            type: "object",
            nullable: true,
            additionalProperties: { type: "array", items: { type: "string" } },
          },
        },
      },
      PaginationMeta: {
        type: "object",
        properties: {
          currentPage: { type: "integer", example: 1 },
          lastPage: { type: "integer", example: 2 },
          perPage: { type: "integer", example: 12 },
          total: { type: "integer", example: 15 },
        },
      },
      User: {
        type: "object",
        properties: {
          id: { type: "string", example: "1" },
          name: { type: "string" },
          email: { type: "string", format: "email" },
          role: { type: "string", enum: ["customer", "admin"] },
        },
      },
      AuthResponse: {
        type: "object",
        description: "يتم تعيين الجلسة في ملف تعريف ارتباط httpOnly ولا تُعاد في JSON.",
        properties: { user: ref("User") },
      },
      Product: {
        type: "object",
        description: "لا يتضمن رابط التنزيل مطلقًا.",
        properties: {
          id: { type: "string", example: "1" },
          title: { type: "string" },
          category: { type: "string" },
          price: { type: "string", example: "9.00" },
          description: { type: "string" },
          imageUrl: { type: "string", format: "uri" },
          maxQuantity: { type: "integer", example: 1, description: "القيمة دائمًا 1 للمنتجات الرقمية." },
          isActive: { type: "boolean" },
        },
      },
      AdminProduct: {
        allOf: [
          ref("Product"),
          {
            type: "object",
            properties: { hasFile: { type: "boolean", description: "تم رفع ملف المنتج." } },
          },
        ],
      },
      Cart: {
        type: "object",
        properties: {
          items: {
            type: "array",
            items: {
              type: "object",
              properties: { product: ref("Product"), quantity: { type: "integer", example: 1 } },
            },
          },
          total: { type: "string", example: "21.50" },
        },
      },
      OrderItem: {
        type: "object",
        properties: {
          productId: { type: "string", example: "1" },
          title: { type: "string" },
          unitPrice: { type: "string", example: "9.00", description: "السعر وقت عملية الشراء." },
        },
      },
      Order: {
        type: "object",
        properties: {
          id: { type: "string", example: "1" },
          status: { type: "string", enum: ["pending", "paid", "failed"] },
          total: { type: "string", example: "21.50" },
          createdAt: { type: "string", format: "date-time" },
          items: { type: "array", items: ref("OrderItem") },
        },
      },
      AdminOrder: {
        allOf: [
          ref("Order"),
          {
            type: "object",
            properties: {
              user: {
                type: "object",
                properties: {
                  id: { type: "string" },
                  name: { type: "string" },
                  email: { type: "string", format: "email" },
                },
              },
            },
          },
        ],
      },
      LibraryItem: {
        type: "object",
        properties: { product: ref("Product"), purchasedAt: { type: "string", format: "date-time" } },
      },
      DownloadLink: {
        type: "object",
        properties: {
          url: { type: "string", format: "uri" },
          expiresAt: { type: "string", format: "date-time" },
        },
      },
    },
  },
  paths: {
    "/auth/register": {
      post: {
        tags: ["المصادقة"],
        summary: "إنشاء حساب (UC-04)",
        requestBody: {
          required: true,
          content: json({
            type: "object",
            required: ["name", "email", "password"],
            properties: {
              name: { type: "string", example: "Ahmed Ali" },
              email: { type: "string", format: "email", example: "ahmed@example.com" },
              password: { type: "string", minLength: 8, example: "password123" },
            },
          }),
        },
        responses: {
          201: ok("تم إنشاء الحساب.", ref("AuthResponse")),
          409: error("`EMAIL_TAKEN`"),
          422: validation,
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["المصادقة"],
        summary: "تسجيل الدخول (UC-05)",
        requestBody: {
          required: true,
          content: json({
            type: "object",
            required: ["email", "password"],
            properties: {
              email: { type: "string", format: "email", example: "ahmed@example.com" },
              password: { type: "string", example: "password123" },
            },
          }),
        },
        responses: {
          200: ok("تم تسجيل الدخول.", ref("AuthResponse")),
          401: error("`INVALID_CREDENTIALS`"),
          422: validation,
        },
      },
    },
    "/auth/logout": {
      post: {
        tags: ["المصادقة"],
        summary: "إبطال رمز الدخول",
        description: "يبطل جميع رموز الدخول الصادرة لهذا المستخدم قبل تسجيل الخروج.",
        security: secured,
        responses: { 204: ok("تم تسجيل الخروج."), 401: unauthenticated },
      },
    },
    "/auth/me": {
      get: {
        tags: ["المصادقة"],
        summary: "المستخدم المسجل دخوله",
        security: secured,
        responses: { 200: ok("بيانات المستخدم الحالي.", ref("User")), 401: unauthenticated },
      },
    },
    "/products": {
      get: {
        tags: ["المنتجات"],
        summary: "عرض المنتجات الظاهرة مع البحث والتصنيف والترقيم (UC-01، UC-02)",
        parameters: productFilters,
        responses: { 200: ok("صفحة من المنتجات.", paginated(ref("Product"))) },
      },
    },
    "/products/{id}": {
      get: {
        tags: ["المنتجات"],
        summary: "تفاصيل المنتج (UC-03)",
        parameters: [idParam("id", "معرّف المنتج.")],
        responses: {
          200: ok("المنتج.", ref("Product")),
          404: error("`PRODUCT_NOT_FOUND` — المنتج مفقود أو مخفي."),
        },
      },
    },
    "/cart": {
      get: {
        tags: ["السلة"],
        summary: "محتويات السلة والإجمالي (UC-06)",
        security: secured,
        responses: { 200: ok("السلة.", ref("Cart")), 401: unauthenticated },
      },
    },
    "/cart/items": {
      post: {
        tags: ["السلة"],
        summary: "إضافة منتج إلى السلة",
        security: secured,
        requestBody: {
          required: true,
          content: json({
            type: "object",
            required: ["productId"],
            properties: { productId: { type: "string", example: "1" } },
          }),
        },
        responses: {
          201: ok("تمت الإضافة. تعرض الاستجابة السلة المحدّثة.", ref("Cart")),
          401: unauthenticated,
          404: error("`PRODUCT_NOT_FOUND`"),
          409: error("`PRODUCT_ALREADY_IN_CART` أو `PRODUCT_ALREADY_PURCHASED`"),
          422: validation,
        },
      },
    },
    "/cart/items/{productId}": {
      delete: {
        tags: ["السلة"],
        summary: "إزالة منتج من السلة",
        security: secured,
        parameters: [idParam("productId", "معرّف المنتج.")],
        responses: { 204: ok("تمت الإزالة."), 401: unauthenticated },
      },
    },
    "/orders": {
      post: {
        tags: ["الطلبات"],
        summary: "شراء جميع عناصر السلة (UC-07)",
        description:
          "ينشئ الطلب بحالة `pending` وفقًا للأسعار الحالية، ويرسل الدفع إلى بيئة المحاكاة، " +
          "ثم يجعله `paid` بعد إنشاء حقوق التنزيل وإفراغ السلة، أو `failed` مع إبقاء السلة دون تغيير.",
        security: secured,
        requestBody: {
          required: false,
          content: json({
            type: "object",
            properties: {
              sandboxOutcome: {
                type: "string",
                enum: ["success", "failed", "pending"],
                default: "success",
                description: "يحدد نتيجة الدفع في بيئة المحاكاة. للاستخدام التجريبي والاختبار.",
              },
            },
          }),
        },
        responses: {
          201: ok("تم إنشاء الطلب. الحالة `paid`، أو `pending` إلى أن يتم تأكيد الدفع.", ref("Order")),
          401: unauthenticated,
          402: error("`PAYMENT_FAILED` — تبقى السلة كما كانت."),
          422: error("`CART_EMPTY`"),
        },
      },
      get: {
        tags: ["الطلبات"],
        summary: "طلبات المستخدم مرتبة من الأحدث",
        security: secured,
        parameters: pageParams,
        responses: { 200: ok("صفحة من الطلبات.", paginated(ref("Order"))), 401: unauthenticated },
      },
    },
    "/orders/{id}": {
      get: {
        tags: ["الطلبات"],
        summary: "أحد طلبات المستخدم",
        security: secured,
        parameters: [idParam("id", "معرّف الطلب.")],
        responses: {
          200: ok("الطلب.", ref("Order")),
          401: unauthenticated,
          404: error("`ORDER_NOT_FOUND` — الطلب مفقود أو يخص مستخدمًا آخر."),
        },
      },
    },
    "/library": {
      get: {
        tags: ["المكتبة"],
        summary: "المنتجات المشتراة (UC-08)",
        security: secured,
        responses: {
          200: ok("المنتجات المشتراة.", {
            type: "object",
            properties: { data: { type: "array", items: ref("LibraryItem") } },
          }),
          401: unauthenticated,
        },
      },
    },
    "/library/{productId}/download": {
      get: {
        tags: ["المكتبة"],
        summary: "رابط تنزيل مؤقت بعد التحقق من الشراء (UC-09)",
        description: "الرابط موقع رقميًا وصالح لمدة خمس دقائق.",
        security: secured,
        parameters: [idParam("productId", "معرّف المنتج.")],
        responses: {
          200: ok("رابط موقع.", ref("DownloadLink")),
          401: unauthenticated,
          403: error("`PRODUCT_NOT_PURCHASED`"),
          404: error("`FILE_NOT_AVAILABLE` — لم يُرفع ملف المنتج بعد."),
        },
      },
    },
    "/downloads/{productId}": {
      get: {
        tags: ["المكتبة"],
        summary: "رابط التنزيل الموقع نفسه",
        description:
          "يفتح الرابط مباشرة في المتصفح، لذلك لا يحمل ترويسة Authorization. " +
          "يتحقق الخادم من التوقيع ووقت الانتهاء وعملية الشراء، ثم يرسل الملف.",
        parameters: [
          idParam("productId", "معرّف المنتج."),
          { name: "user", in: "query", required: true, schema: { type: "string" } },
          { name: "expires", in: "query", required: true, schema: { type: "integer" } },
          { name: "signature", in: "query", required: true, schema: { type: "string" } },
        ],
        responses: {
          200: { description: "الملف.", content: { "application/octet-stream": { schema: { type: "string", format: "binary" } } } },
          403: error("`DOWNLOAD_LINK_INVALID` — انتهت صلاحية الرابط أو تم تعديله."),
        },
      },
    },
    "/admin/products": {
      get: {
        tags: ["الإدارة"],
        summary: "جميع المنتجات، بما فيها المخفية (UC-10)",
        security: secured,
        parameters: productFilters,
        responses: {
          200: ok("صفحة من المنتجات.", paginated(ref("AdminProduct"))),
          401: unauthenticated,
          403: adminOnly,
        },
      },
      post: {
        tags: ["الإدارة"],
        summary: "إضافة منتج",
        security: secured,
        requestBody: {
          required: true,
          content: json({ ...productInput, required: ["title", "category", "price", "description", "imageUrl"] }),
        },
        responses: {
          201: ok("تم إنشاء المنتج.", ref("AdminProduct")),
          401: unauthenticated,
          403: adminOnly,
          422: validation,
        },
      },
    },
    "/admin/products/{id}": {
      patch: {
        tags: ["الإدارة"],
        summary: "تعديل منتج أو إخفاؤه بتغيير isActive",
        security: secured,
        parameters: [idParam("id", "معرّف المنتج.")],
        requestBody: { required: true, content: json(productInput) },
        responses: {
          200: ok("تم تحديث المنتج.", ref("AdminProduct")),
          401: unauthenticated,
          403: adminOnly,
          404: error("`PRODUCT_NOT_FOUND`"),
          422: validation,
        },
      },
    },
    "/admin/products/{id}/file": {
      post: {
        tags: ["الإدارة"],
        summary: "رفع ملف المنتج القابل للتنزيل أو استبداله",
        security: secured,
        parameters: [idParam("id", "معرّف المنتج.")],
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["file"],
                properties: { file: { type: "string", format: "binary" } },
              },
            },
          },
        },
        responses: {
          200: ok("تم حفظ الملف.", ref("AdminProduct")),
          401: unauthenticated,
          403: adminOnly,
          404: error("`PRODUCT_NOT_FOUND`"),
          422: validation,
        },
      },
    },
    "/admin/orders": {
      get: {
        tags: ["الإدارة"],
        summary: "جميع الطلبات مع حالاتها ومشتريها (UC-11)",
        security: secured,
        parameters: pageParams,
        responses: {
          200: ok("صفحة من الطلبات.", paginated(ref("AdminOrder"))),
          401: unauthenticated,
          403: adminOnly,
        },
      },
    },
  },
};
