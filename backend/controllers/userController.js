import User from "../models/User.js";
import { findDocumentById, isValidObjectId } from "../utils/index.js";


export const updateUser = async (req, res) => {
  const {username, email, password} = req.body;

  const id = req.user._id;
  console.log('User : ', req);
  if (isValidObjectId(id, res)) return;

  try {
    
    const user = await findDocumentById(User, id, res);
    
    if(!user) return;

    user.username = username || user.username;
    user.email = email || user.email;
    user.password = password || user.password;

    await user.save();

    return res.status(200).json({message: 'The user details updated successfully'});

  } catch (error) {
    console.error('Error at updateUser', error);
    return res.status(500).json({error: 'Internal Server Error'});
  }
  
};