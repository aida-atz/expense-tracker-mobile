export type AuthUser = {
  id: string;
  email: string;
  createdAt: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  status: "success";
  data: {
    user: AuthUser;
    accessToken: string;
  };
};

export type RegisterRequest = {
  email: string;
  password: string;
};

export type RegisterResponse = {
  status: "success";
  data: {
    user: AuthUser;
  };
};
export type CurrentUserResponse = {
  status: "success";
  data: {
    user: AuthUser;
  };
};
