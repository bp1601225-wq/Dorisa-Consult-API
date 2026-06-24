import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { isHttpError } from "../services/errors";
import { authMiddleware } from "../middleware/AutthenticationChecker";

export const UserController = {

  
  async GetAllUsers(req: Request, res: Response) {
  try {
    const user = (req.user as any); // ✅ now fully typed

    console.log("LOGGED IN USER:", user); // 👈 TEST POINT

    const result = await UserService.getAllUsers(req.query);

    return res.status(200).json({
      message: "Users fetched successfully",
      data: result.data,
      total: result.total,
      requestedBy: user, // optional debug
    });

  } catch (error: any) {
    console.error("GET ALL USERS ERROR:", error);

    return res.status(500).json({
      message: "Failed to fetch users",
      error: error.message,
    });
  }
},



// User creation
async createUser(req: Request, res: Response) {

  try {

    const newUser = await UserService.createUser(req.body);

    return res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });


  } catch (error: any) {

    console.error("CREATE USER ERROR:", error);


    if (isHttpError(error)) {
      return res.status(error.statusCode).json({
        message: error.message
      });
    }


    return res.status(400).json({
      message: error.message,
    });

  }

},

async EditUser(req: Request, res: Response) {
try {
const id = req.params.id as string;
const user = await UserService.editUser(id, req.body);

return res.status(200).json({
message: "User updated successfully",
data: user,
});

} catch (error: any) {
console.error(error);
if (isHttpError(error)) {
  return res.status(error.statusCode).json({ message: error.message });
}
return res.status(500).json({
message: "Failed to update user",
error: error.message,
});
}
},

async DeleteUser(req: Request, res: Response){

  try {
  await UserService.deleteUser(req.params.id as string)
return res.status(200).json({
  sucess:true,
  message: "user deleted sucesfully",
})

  } catch(error:any){
    console.log(error)
    return res.status(500).json({
      message: "failed to delete user",
      error: error.message
    })
  }

  
  },

async GetUserById(req: Request, res: Response) {
  try {

    const { id } = req.params as any;

    const user = await UserService.getUserById(id);


    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }


    return res.status(200).json({
      message: "User fetched successfully",
      data: user,
    });


  } catch (error: any) {

    console.error("GET USER BY ID ERROR:", error);


    if (isHttpError(error)) {
      return res
        .status(error.statusCode)
        .json({ message: error.message });
    }


    return res.status(400).json({
      message: error.message,
    });

  }
},
};
