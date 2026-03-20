const loginUser = async (data) => {
  console.log(data)
 
 try{
  return fetch("https://versal-backend-delta.vercel.app/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(data=>data.json())
} catch (error) {
  console.error("Login Api error:" ,error);
  return { success: false, message: "Server error" };
}
};

const SignUp = async (data) => {
  try{
  const response = await fetch("https://versal-backend-delta.vercel.app/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      return result;
      // .then(data=>data.json())
} catch(error) {
  console.error("SignUp Api not respone:",error);
  return { success: false, message: "Server error" };
}
};

const getUserData = async () => {
  const token = localStorage.getItem("token");

  try {
    const res = await fetch("https://versal-backend-delta.vercel.app/api/get-user", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        // "Content-Type": "application/json"
        'ngrok-skip-browser-warning': 'true'
      }
    })

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Fetch user data error:", error);
    return { success: false, message: "Error fetching user data" };
  }
};

const getSelfData = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch("https://versal-backend-delta.vercel.app/api/me", {
    headers: {
      Authorization: `Bearer ${token}`,
      'ngrok-skip-browser-warning': 'true'
    },
  });

  return await res.json();
};

const updateprofile = async (formData) => {
  const token = localStorage.getItem("token");

  const res = await fetch("https://versal-backend-delta.vercel.app/api/update-profile", {
    method: "PUT",
    headers: {
      // "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      'ngrok-skip-browser-warning': 'true'
    },
    // body: JSON.stringify(updatedData),
    body: formData 
  });
  return res.json();
};

const resetPasswordAPI=async(password, token) => {
 try{
const response=await fetch(`https://versal-backend-delta.vercel.app/api/reset-password/${token}`,{
   method: "POST",
      headers: {
        "Content-Type": "application/json",
        'ngrok-skip-browser-warning': 'true'
      },
      body: JSON.stringify({ password })
    });
 const data = await response.json();
  return data;
 } catch (error) {
    throw new Error("Could not fetch data",error);
}
};

 const sendOtpAPI = async (token) => {
  try {
    const response = await fetch("https://versal-backend-delta.vercel.app/api/otp-send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true", 
      },
    });

    const data = await response.json();
    return { success: response.ok, ...data };
  } catch (error) {
    throw new Error("Could not fetch data",error);
  }
};

 const verifyOtpAPI = async (otp, token) => {
  try {
    const res = await fetch("https://versal-backend-delta.vercel.app/api/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({ otp }),
    });

    const data = await res.json();
    return { success: res.ok, ...data };
  } catch (error) {
    throw new Error("Could not fetch data",error);
  }
};

export { loginUser, SignUp, getUserData , getSelfData , updateprofile ,resetPasswordAPI, sendOtpAPI , verifyOtpAPI};



