// controllers/userController.js
const { User } = require('../models/users');
const bcrypt = require('bcrypt');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};


// POST /profile-route: update name, email and (optionally) password of the logged-in user
exports.postEditUser = async (req, res) => {
  const { fullname, email, password } = req.body;
  const errors = { fullname: '', email: '', password: '' };
  try {
    const user = await User.findById(res.locals.userId);
    if (!user) {
      errors.email = 'User not found';
      return res.status(404).json({ errors });
    }
    if (fullname) user.fullname = fullname;
    if (email) user.email = email;
    if (password) user.password = password; // hashed by the pre-save hook
    await user.save();
    res.json({ success: true });
  } catch (err) {
    if (err.code === 11000) errors.email = 'Email already taken';
    else if (err.errors) Object.values(err.errors).forEach((e) => { if (e.path in errors) errors[e.path] = e.message; });
    else errors.email = 'Could not update the profile';
    res.status(400).json({ errors });
  }
};

// POST /changePass: check the current password, then save the new one
exports.postChangePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const errors = { currentPassword: '', newPassword: '', confirmPassword: '' };
  try {
    const user = await User.findById(res.locals.userId);
    if (!user || !(await bcrypt.compare(currentPassword || '', user.password))) {
      errors.currentPassword = 'Current password is incorrect';
      return res.status(400).json({ errors });
    }
    if (!newPassword || newPassword.length < 6) {
      errors.newPassword = 'Minimum password length is 6 characters';
      return res.status(400).json({ errors });
    }
    user.password = newPassword; // hashed by the pre-save hook
    await user.save();
    res.json({ success: true });
  } catch (err) {
    errors.newPassword = 'Could not change the password';
    res.status(500).json({ errors });
  }
};

 exports.getAllUser=async(req, res) =>{
    try {
      let Users = await userModel
        .find({})
        .populate("allProduct.id", "pName pImages pPrice")
        .populate("user", "name email")
        .sort({ _id: -1 });
      if (Users) {
        return res.json({ Users });
      }
    } catch (err) {
      console.log(err);
    }
  }

   exports.getSingleUser= async(req, res)=> {
    let { uId } = req.body;
    if (!uId) {
      return res.json({ error: "All filled must be required" });
    } else {
      try {
        let User = await userModel
          .findById(uId)
          .select("name email phoneNumber userImage updatedAt createdAt");
        if (User) {
          return res.json({ User });
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

   exports.postAddUser= async(req, res)=> {
    let { allProduct, user, amount, transactionId, address, phone } = req.body;
    if (
      !allProduct ||
      !user ||
      !amount ||
      !transactionId ||
      !address ||
      !phone
    ) {
      return res.json({ message: "All filled must be required" });
    } else {
      try {
        let newUser = new userModel({
          allProduct,
          user,
          amount,
          transactionId,
          address,
          phone,
        });
        let save = await newUser.save();
        if (save) {
          return res.json({ success: "User created successfully" });
        }
      } catch (err) {
        return res.json({ error: error });
      }
    }
  }

   

   exports.getDeleteUser= async(req, res)=> {
    let { oId, status } = req.body;
    if (!oId || !status) {
      return res.json({ message: "All filled must be required" });
    } else {
      let currentUser = userModel.findByIdAndUpdate(oId, {
        status: status,
        updatedAt: Date.now(),
      });
      currentUser.exec((err, result) => {
        if (err) console.log(err);
        return res.json({ success: "User updated successfully" });
      });
    }
  }

   exports.changePassword= async(req, res)=> {
    let { uId, oldPassword, newPassword } = req.body;
    if (!uId || !oldPassword || !newPassword) {
      return res.json({ message: "All filled must be required" });
    } else {
      const data = await userModel.findOne({ _id: uId });
      if (!data) {
        return res.json({
          error: "Invalid user",
        });
      } else {
        const oldPassCheck = await bcrypt.compare(oldPassword, data.password);
        if (oldPassCheck) {
          newPassword = bcrypt.hashSync(newPassword, 10);
          let passChange = userModel.findByIdAndUpdate(uId, {
            password: newPassword,
          });
          passChange.exec((err, result) => {
            if (err) console.log(err);
            return res.json({ success: "Password updated successfully" });
          });
        } else {
          return res.json({
            error: "Your old password is wrong!!",
          });
        }
      }
    }
  }

