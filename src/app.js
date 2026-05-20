const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "practice_secret_key";

app.use(express.json());

// Демонстраційні користувачі.
// У реальному проєкті вони зберігалися б у базі даних.
const users = [
  {
    id: 1,
    email: "admin@example.com",
    passwordHash: bcrypt.hashSync("admin123", 10),
    role: "admin"
  },
  {
    id: 2,
    email: "user@example.com",
    passwordHash: bcrypt.hashSync("user123", 10),
    role: "user"
  }
];

app.get("/", (req, res) => {
  res.json({
    message: "Express застосунок успішно працює",
    port: PORT
  });
});

// POST /login приймає email і password та повертає JWT
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((item) => item.email === email);

  if (!user) {
    return res.status(401).json({
      message: "Невірний email або пароль"
    });
  }

  const isPasswordValid = bcrypt.compareSync(password, user.passwordHash);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Невірний email або пароль"
    });
  }

  const token = jwt.sign(
    {
     userId: user.id,
      email: user.email,
      role: user.role
    },
    JWT_SECRET,
    {
      expiresIn: "1h"
    }
  );

  return res.json({
    accessToken: token
  });
});

// Middleware authenticate перевіряє JWT з Authorization: Bearer <token>
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "Токен відсутній"
    });
  }

  const [type, token] = authHeader.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({
      message: "Невірний формат токена"
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Недійсний або прострочений токен"
    });
  }
}

// Middleware authorize(role) перевіряє роль користувача
function authorize(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({
        message: "Доступ заборонено"
      });
    }

    next();
  };
}

// Захищений endpoint тільки для admin
app.get("/admin", authenticate, authorize("admin"), (req, res) => {
  res.json({
    message: "Доступ дозволено. Це сторінка адміністратора.",
    user: req.user
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});