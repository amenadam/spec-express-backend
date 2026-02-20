let users = [];
let newId = 1;

export const getAllUsers = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Users retrieved!",
    users,
  });
};

export const getUser = (req, res) => {
  const userId = parseInt(req.params.id);

  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found!",
    });
  }

  res.status(200).json({
    success: true,
    message: "User found",
    user,
  });
};

export const createUser = (req, res) => {
  const { fullName, email, password } = req.body || {}; // 🔥 safe destructuring

  if (!fullName || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required!",
    });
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

export const updateUser = (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found!",
    });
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

export const deleteUser = (req, res) => {
  const userIndex = users.findIndex((u) => u.id === parseInt(req.params.id));

  if (userIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "User not found!",
    });
  }

  users.splice(userIndex, 1);

  res.status(200).json({
    success: true,
    message: "User deleted successfully!",
  });
};
