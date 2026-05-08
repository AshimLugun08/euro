import { Remote } from "../../utils/Remote";

export const loginUser = async (username, password) => {
  console.log("username==",username,password)
  const url = `${Remote.BASE_URL}/Login`; 
  console.log("url==",url)

  const formdata = new FormData();
  formdata.append("Username", username);
  formdata.append("Password", password);


  const requestOptions = {
    method: "POST",
    body: formdata,
    redirect: "follow",
  };

  try {
    const response = await fetch(url, requestOptions);
    const result = await response.json(); 
    return result;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};



 
export const ProfileDetailsData = async (userId) => {
  const url = `${Remote.BASE_URL}/ProfileDetails`;

  console.log("userId---",userId)

  try {
    const formData = new FormData();
    formData.append('EmployeeUserid', userId);

    const requestOptions = {
      method: 'POST',
      body: formData,
      redirect: 'follow',
    };

    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data; // return the profile details
  } catch (error) {
    console.error('Error fetching profile details:', error);
  }
};





export const updateProfileData = async (updateData) => {
  const url = `${Remote.BASE_URL}/UpdateProfileDetails`;

  console.log('update==',updateData)

  try {
    const formData = new FormData();

    // Append all text fields
    formData.append('EmployeeUserid', updateData.EmployeeUserid);
    formData.append('EmployeeName', updateData.EmployeeName);
    formData.append('FatherName', updateData.FatherName);
    formData.append('Dob', updateData.Dob);
    formData.append('Gender', updateData.Gender);
    formData.append('Mobileno', updateData.Mobileno);
    formData.append('Email', updateData.Email);
    formData.append('Address', updateData.Address);
    formData.append('CityName', updateData.CityName);
    formData.append('DistrictName', updateData.DistrictName);
    formData.append('StateName', updateData.StateName);
    formData.append('PinCode', updateData.PinCode);
    formData.append('CAddress', updateData.CAddress);
    formData.append('CCityName', updateData.CCityName);
    formData.append('CDistrictName', updateData.CDistrictName);
    formData.append('CStateName', updateData.CStateName);
    formData.append('CPinCode', updateData.CPinCode);

    // Append image file if exists
    if (updateData.ProfileImage) {
      formData.append('ProfileImage', {
        uri: updateData.ProfileImage, // local uri from ImagePicker
        type: 'image/jpeg',           // or 'image/png' depending on your file
        name: 'profile.jpg',          // file name
      });
    }

    // Optional files
    if (updateData.FrontAadharcardFile) formData.append('FrontAadharcardFile', updateData.FrontAadharcardFile);
    if (updateData.BackAadharcardFile) formData.append('BackAadharcardFile', updateData.BackAadharcardFile);
    if (updateData.PancardFile) formData.append('PancardFile', updateData.PancardFile);
    if (updateData.PassbookFile) formData.append('PassbookFile', updateData.PassbookFile);

    const requestOptions = {
      method: 'POST',
      body: formData,
      redirect: 'follow',
    };

    const response = await fetch(url, requestOptions);
    console.log('response==',response)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating profile:', error);
    throw error;
  }
};


export const GetCalendarAttendance = async (attendance) => {
  const { userId, month, year } = attendance || {};

  // Build URL with query params
  const url = `${Remote.BASE_URL}/GetCalendarAttendance?userId=${encodeURIComponent(
    userId
  )}&month=${encodeURIComponent(month)}&year=${encodeURIComponent(year)}`;

  console.log("Attendance Request:", attendance);
  console.log("Final URL:", url);

  try {
    const requestOptions = {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    };

    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      console.error(`HTTP Error: ${response.status} - ${response.statusText}`);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Attendance Response:", data);
    return data;

  } catch (error) {
    console.error('Unable to fetch attendance data:', error);
    return null;
  }
};





export const MarkLogInAttendance = async (attendance) => {
  const { Userid, location } = attendance || {};

  if (!Userid) {
    console.error('User ID is required');
    return null;
  }

  console.log("userid", Userid,location);


  const url = `${Remote.BASE_URL}/MarkLogInAttendance?Userid=${encodeURIComponent(Userid)}&location=${encodeURIComponent(location || '')}`;



  console.log("Attendance Request URL:", url);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Attendance Response:", data);
    return data;
  } catch (error) {
    console.error('Unable to post attendance data:', error);
    return null;
  }
};



export const MarkLogOutAttendance = async (attendance) => {
  const { Userid, location } = attendance || {};

  if (!Userid) {
    console.error('User ID is required');
    return null;
  }

  // Build URL with query params
  const url = `${Remote.BASE_URL}/MarkLogOutAttendance?Userid=${encodeURIComponent(
    Userid
  )}&location=${encodeURIComponent(location || '')}`;

  console.log("LogOut Attendance Request:", attendance);
  console.log("Final URL:", url);

  try {
    const requestOptions = {
      method: 'POST', // POST method
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}), // empty body, API uses query params
    };

    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      console.error(`HTTP Error: ${response.status} - ${response.statusText}`);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("LogOut Attendance Response:", data);
    return data;

  } catch (error) {
    console.error('Unable to post LogOut attendance data:', error);
    return null;
  }
};


export const SelfReport = async (attendance = {}) => {
  const { userid } = attendance;

  if (!userid) {
    console.error('User ID is required');
    return null;
  }

  // Build URL with query params
  const url = `${Remote.BASE_URL}/SelfReport?userid=${encodeURIComponent(userid)}`;

  console.log("SelfReport Request Data:", attendance);
  console.log("Final URL:", url);

  try {
    const response = await fetch(url, {
      method: 'POST', // POST method
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      // Send attendance object in body if needed, otherwise can be empty
      body: JSON.stringify(attendance),
    });

    if (!response.ok) {
      console.error(`HTTP Error: ${response.status} - ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    console.log("SelfReport Response:", data);
    return data;

  } catch (error) {
    console.error('Unable to post SelfReport data:', error);
    return null;
  }
};
