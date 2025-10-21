const User = require("../model/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/otpEmailService");

exports.user = async (req, res) => {
  try {
    let { email, password } = req.body;
    console.log(req.body)
let randomNumber = Math.floor(100000 + Math.random() * 900000).toString();
    if (!email || !password) {
      return res.json({status:400, success: false, message: "Email and Password are required!" });
    }

    const existingUser = await User.findOne({ email });

    const otpExpiration = new Date();
    otpExpiration.setMinutes(otpExpiration.getMinutes() + 5);

    const subject = "Your OTP for Pawdailies";
    const text = `Your OTP is ${randomNumber}`;
    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>2FA Code</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="background-color: #ffffff; max-width: 600px; margin: auto; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <h2 style="color: #031a6b; margin: 0;">OTP Code</h2>
      </td>
    </tr>
    <tr>
      <td align="center" style="font-size: 16px; color: #333; padding: 10px 20px;">
        Here is your verification code:
      </td>
    </tr>
    <tr>
      <td align="center" style="padding: 15px; color:  #031a6b; font-size: 24px; font-weight: bold; border-radius: 5px;">
        ${randomNumber}
      </td>
    </tr>
    <tr>
      <td align="center" style="font-size: 14px; color: #666; padding: 20px;">
        Please make sure you never share this code with anyone.
      </td>
    </tr>
    <tr>
      <td align="center" style="padding: 20px; font-size: 14px; color: #031a6b;">
        <strong>Pawdailies</strong> - Secure & Reliable
      </td>
    </tr>
  </table>
</body>
</html>`;

    if (existingUser) {
      if (existingUser.status !== "confirmed") {
        // Update OTP and expiration
        existingUser.randomNumber = randomNumber;
        existingUser.otpExpiration = otpExpiration;
        await existingUser.save();

        // await sendEmail(email, subject, text, html);

        return res.json({
          status:"202",
          success: true,
          message:
            "Email already exists but is not confirmed. New OTP sent to email.",
        });
      }

      return res.json({
        status:409,
        success: false,
        message: "Email Already Exists and is confirmed!",
      });
    }

    // Hash the password for new user
    const hashedPassword = await bcrypt.hash(password, 10);

    req.body.password = hashedPassword;
    req.body.randomNumber = randomNumber;
    req.body.otpExpiration = otpExpiration;

    const newUser = await User.create(req.body);

    // await sendEmail(email, subject, text, html);

    res.json({
      status:200,
      success: true,
      message: "User Registered Successfully! OTP sent to email.",
    });
  } catch (err) {
    console.error("Registration Error:", err);
    res.json({ success: false, message: "Error registering user" });
  }
};

exports.userFromGoogle = async (req, res) => {
  try {
    const { email } = req.body;
    const isUser = await User.findOne({ email: email });
    if (isUser) {
      const token = await jwt.sign(
        { id: isUser._id },
        process.env.JWT_SECRET || "shhhhh",
        { expiresIn: "7d" }
      );
      return res.json({
        success: true,
        message: "Loged in successfully!",
        status: 200,
        token,
      });
    }
    const user = await User.create(req.body);
    const token = await jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "shhhhh",
      { expiresIn: "7d" }
    );
    res.json({
      status: 200,
      success: true,
      message: "User Registered Successfully!",
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error registering user" });
  }
};
exports.login = async (req, res) => {
  console.log(req.body)
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.json({ message: "User not found", success: false, status: 404 });
    }

    // If user is pending, regenerate OTP, update expiration, send email
    if (user.status === "pending") {
      const newOtp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
      const otpExpiration = new Date();
      otpExpiration.setMinutes(otpExpiration.getMinutes() + 5); // 5 minutes

      user.randomNumber = newOtp;
      user.otpExpiration = otpExpiration;
      await user.save();

      const subject = "Your OTP for Pawdailies";
      const text = `Your OTP is ${newOtp}`;
      const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>2FA Code</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" align="center" style="background-color: #ffffff; max-width: 600px; margin: auto; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <h2 style="color: #031a6b; margin: 0;">OTP Code</h2>
      </td>
    </tr>
    <tr>
      <td align="center" style="font-size: 16px; color: #333; padding: 10px 20px;">
        Here is your verification code:
      </td>
    </tr>
    <tr>
      <td align="center" style="padding: 15px; color:  #031a6b; font-size: 24px; font-weight: bold; border-radius: 5px;">
        ${newOtp}
      </td>
    </tr>
    <tr>
      <td align="center" style="font-size: 14px; color: #666; padding: 20px;">
        Please make sure you never share this code with anyone.
      </td>
    </tr>
    <tr>
      <td align="center" style="padding: 20px; font-size: 14px; color: #031a6b;">
        <strong>Pawdailies</strong> - Secure & Reliable
      </td>
    </tr>
  </table>
</body>
</html>`;

      // await sendEmail(user.email, subject, text, html);

      return res.json({
        message:
          "Your account is pending confirmation. A new OTP has been sent to your email.",
        success: false,
        status: 403,
      });
    }

    const comparedPassword = await bcrypt.compare(password, user.password);

    if (comparedPassword) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      return res.json({
        status: 200,
        success: true,
        message: "User Logged in",
        user,
        token,
      });
    } else {
      return res.json({ message: "Password incorrect", success: false, status: 401 });
    }
  } catch (err) {
    console.error("Login error:", err);
    res.json({ message: "Internal server error", success: false, status: 500 });
  }
};



exports.get = async (req, res) => {
  try {
    const { id } = req.params

    const user = await User.findOne({ _id: id });
    return res.json({
      meassage: "User Featched Successfully!",
      success: true,
      status: 200,
      user,
    });
  } catch (err) {
    console.log(err.message);
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { email, randomNumber } = req.body;

    const findedUser = await User.findOne({ email });
    if (!findedUser) {
      return res.json({
        message: "Email not Found!",
        success: false,
        status: 404,
      });
    }

    if (String(randomNumber) !== String(findedUser.randomNumber)) {
      return res.json({
        message: "OTP Not Matched!",
        status: 404,
        success: false,
      });
    }

    const currentTime = new Date();
    if (currentTime > findedUser.otpExpiration) {
      return res.json({
        message: "OTP Expired!",
        status: 400,
        success: false,
      });
    }

    findedUser.status = "confirmed";
    await findedUser.save();

    const token = jwt.sign({ id: findedUser._id }, "shhhhh");

    return res.json({
      message: "OTP verified Successfully!",
      status: 200,
      success: true,
      token,
    });
  } catch (error) {
    console.log(error.message)
    res.status(500).json({ message: "Server Error", success: false });
  }
};

exports.verifyPassword = async (req, res) => {
  try {
    const { email, currentPassword } = req.body;
    const findedUser = await User.findOne({ email });
    const match = await bcrypt.compare(currentPassword, findedUser.password);
    if (match) {
      return res.json({
        message: "Password Matched!",
        status: 200,
        success: true,
      });
    } else {
      return res.json({
        message: "Password not Matched!",
        status: 404,
        success: false,
      });
    }
  } catch (err) {
    console.log(err.message);
  }
};
exports.changePassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    console.log(email, newPassword);
    const findedUser = await User.findOne({ email });
    const hash = await bcrypt.hash(newPassword, 10);
    console.log(findedUser.password);
    findedUser.password = hash;
    console.log(hash);
    await findedUser.save();
    const findedUse = await User.findOne({ email });
    return res.json({
      message: "Password Updated Successfully!",
      success: true,
      status: 200,
    });
  } catch (err) {
    console.log(err.message);
  }
};
// exports.findEmailAndSendOtp = async (req, res) => {
//   try {
//     const { email, newPassword } = req.body;
//     console.log(email, newPassword);
//     const findedUser = await User.findOne({ email });
//     if (!findedUser) {
//       return res.json({
//         message: "Email not found ",
//         success: false,
//         status: 404,
//       });
//     } else {
//       const otp = Math.floor(100000 + Math.random() * 900000).toString();
//       findedUser.randomNumber = otp;
//       await findedUser.save();
//       const subject = "Your OTP for PetDailyKit";
//       const text = `Your OTP is ${otp}`;
//       const html = `<strong>Your OTP is ${otp}</strong>`;
//       //await sendEmail(email, subject, text, html);
//       return res.json({
//         message: "Otp Sent Successfully!",
//         success: true,
//         status: 200,
//       });
//     }
//   } catch (err) {
//     console.log(err.message);
//   }
// };

exports.findEmailAndSendOtp = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    console.log(email, newPassword);
    const findedUser = await User.findOne({ email });
    if (!findedUser) {
      return res.json({
        message: "Email not found ",
        success: false,
        status: 404,
      });
    } else {
      const otp = Math.floor(100000 + Math.random() * 900000);
      findedUser.randomNumber = otp;
      findedUser.status = "pending";
      await findedUser.save();
      const subject = "Your OTP for PetDailyKit";
      const text = `Your OTP is ${otp}`;
      const html = `<strong>Your OTP is ${otp}</strong>`;
      console.log(otp);
      // await sendEmail(email, subject, text, html);
      return res.json({
        message: "Otp Sent Successfully!",
        success: true,
        status: 200,
      });
    }
  } catch (err) {
    console.log(err.message);
  }
};
exports.update = async (req, res) => {
  try {
    const userData = req.body;
    const { _id } = req.params;
    console.log(`User data = ${userData} && _id = ${_id}`);
    const updatedUser = await User.findOneAndUpdate(
      { _id },
      { $set: userData },
      { new: true }
    );
    return res.json({
      message: "User Updated Successfully",
      success: true,
      status: 200,
      updatedUser,
    });
  } catch (error) {
    console.log(error.message);
  }
};
