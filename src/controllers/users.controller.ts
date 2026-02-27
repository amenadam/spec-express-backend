import type { Request, Response } from "express";

interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
}

interface UserParams {
  id: string;
}

interface CreateUserBody {
  fullName: string;
  email: string;
  password: string;
}

interface UpdateUserBody {
  fullName?: string;
  email?: string;
}
let users: User[] = [];
let newId: number = 1;

export const getAllUsers = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    message: "Users retrieved!",
    users,
  });
};

export const getUser = (req: Request, res: Response): void => {
  const userId = Number(req.params.id);

  const user = users.find((u) => u.id === userId);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found!",
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: "User found",
    user,
  });
};

export const createUser = (req: Request, res: Response): void => {
  const { fullName, email, password } = req.body || {}; // 🔥 safe destructuring

  if (!fullName || !email || !password) {
    res.status(400).json({
      success: false,
      message: "All fields are required!",
    });
    return;
  }

  const user = {
    id: newId++,
    fullName,
    email,
    password,
  };

  users.push(user);

  res.status(201).json({
    success: true,
    message: "User created successfully!",
    user,
  });
};

export const updateUser = (req: Request, res: Response): void => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found!",
    });

    return;
  }

  const { fullName, email } = req.body || {};

  if (fullName) user.fullName = fullName;
  if (email) user.email = email;

  res.status(200).json({
    success: true,
    message: "User updated successfully!",
    user,
  });
};

export const deleteUser = (req: Request, res: Response): void => {
  const userIndex = users.findIndex((u) => u.id === Number(req.params.id));

  if (userIndex === -1) {
    res.status(404).json({
      success: false,
      message: "User not found!",
    });

    return;
  }

  users.splice(userIndex, 1);

  res.status(200).json({
    success: true,
    message: "User deleted successfully!",
  });
};
