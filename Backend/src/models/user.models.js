const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const UserSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      lowercase: [true, "UserName Must Be Lowercase"],
      trim: true,
      minlength : [3, 'UserName Must Atleast 3 character present'],
      maxlength: [18, "UserName Must Be Less than 18 character"],
    },
    email: {
      type: String,
      unique: [true, "Email Must Be Unique"],
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Provide Authentic Email"],
      required: true,
    },
    password: {
      type: String,
      select: false,
      required: true,
    },
    image: {
      type: String,
      default: null,
    },
    otp: {
      type: String,
      default: null,
      minlength: [6, 'OTP CONTAIN ONLY 6 CHARACTER'],
      maxlength: [6 , 'OTP CONTAIN ONLY 6 CHARACTER'],
    },
    isExpired: {
      type: Boolean,
      default: true,
    },
    otpVerified: {
      type: Boolean,
      default: false,
    },
    otpTime: {
      type: Date,
      default: () => new Date(Date.now() + 5 * 60 * 1000), //timeime calculate / custom logicdefault: () => Date.now() + ...
      // default: null,
    },
    RefreshToken: [
      {
        token: {
          type: String,
          required: true,
        },
        createAt: {
          type: Date,
          default: Date.now, //শুধু current time দরকার	default: Date.now
        },
        expireAt: {
          type: Date,
          default: null,
        },
      },
    ],
  },
  { timestamps: true },
);

/*
এই middleware টা কাজ করবে যখন user signup করবে আর সে যখন একটা password দিবে
তখন যেন password টা Database এ plaintext হিসেবে না save হয়ে hashpassword হিসেবে save হয় । 
*/
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next;
  }
  const salt = await bcrypt.genSalt(Number(process.env.SaltNumber));
  /* 
  এখানে Saltnumber টাকে Number এ convert করে দিতে হবে। 
  কারণ এইটা .env file থেকে string আকারে আসে।
  */
  const hashPassword = await bcrypt.hash(this.password, salt);
  this.password = hashPassword;
});

/* 
এই method টা আমরা use করব login করার সময়। যখন hash password 
আর user এর দেওয়া password টা same কিনা তা check করব। 
*/
UserSchema.methods.comparePassword = async function (enterPassword) {
  return await bcrypt.compare(enterPassword, this.password);
};
const UserModel = mongoose.model("users", UserSchema);
module.exports = UserModel;
