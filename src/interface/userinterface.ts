import { Document } from "mongoose";

/**
 * User document interface (MongoDB)
 */
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IJwtPayload {
  id: string;
  iat?: number;
  exp?: number;
}


/**
 * Login / Register response
 */
export interface IAuthResponse {
  message: string;
  token?: string;
}

