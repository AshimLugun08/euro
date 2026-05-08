import { Remote } from "../../utils/Remote";

export const getStateList = async () => {
  const url = `${Remote.BASE_URL}/v1/get-states/`; 

  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  try {
    const response = await fetch(url, requestOptions);
    const result = await response.json(); // assuming the response is JSON
    return result;
  } catch (error) {
    console.error("Fetch states error:", error);
    throw error;
  }
};


export const getCallTypeList = async () => {
  const url = `${Remote.BASE_URL}/v1/get-call-type/`; 

  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  try {
    const response = await fetch(url, requestOptions);
    const result = await response.json(); // assuming the response is JSON
    return result;
  } catch (error) {
    console.error("Fetch states error:", error);
    throw error;
  }
};



export const GetZoneLists = async () => {
  const url = `${Remote.BASE_URL}/GetZoneLists`; 

  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  try {
    const response = await fetch(url, requestOptions);
    const result = await response.json(); 
    return result;
  } catch (error) {
    console.error("Fetch zone error:", error);
    throw error;
  }
};


export const GetSalesEmployeeLists = async () => {
  const url = `${Remote.BASE_URL}/GetSalesEmployeeLists`; 

  const requestOptions = {
    method: "GET",
    redirect: "follow",
  };

  try {
    const response = await fetch(url, requestOptions);
    const result = await response.json(); 
    return result;
  } catch (error) {
    console.error(" Unable Fetch Employee Name Sales:", error);
    throw error;
  }
};


export const GetCategoryList =async ()=>{
  const url =`${Remote.BASE_URL}/GetCategoryList`
  const requestOptions={
    method:"GET",
    redirect:"follow",
  };

  try {
    const response = await fetch(url,requestOptions);
    const result =await response.json();
    return result;

  } catch (error) {
    console.log("Unable to fetch the Category List",error);
    
  }
}




export const GetSubCategoryList = async (CategoryId) => {
  const url = `${Remote.BASE_URL}/GetSubCategoryList`;

  const formdata = new FormData();
  formdata.append("CategoryId", CategoryId);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formdata, 
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.log("❌ Unable to fetch the subcategory list:", error.message);
    return null;
  }
};




export const GetLeadUpleadedData = async (Dfrom, Dto, EmployeeUserid) => {
  const url = `${Remote.BASE_URL}/GetLeadUpleadedData`;

  console.log("Sending request:", { Dfrom, Dto, EmployeeUserid });

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ Dfrom, Dto, EmployeeUserid }),
    });

    console.log("Response status:", response.status);

    const text = await response.text(); // read raw response
    console.log("Raw response text:", text);

    // Try to parse JSON safely
    let result;
    try {
      result = JSON.parse(text);
    } catch (jsonError) {
      console.error("Failed to parse JSON:", jsonError);
      throw new Error("Invalid JSON response");
    }

    console.log("Parsed result:", result);
    return result;
  } catch (error) {
    console.error("Unable to fetch Lead data:", error);
    throw error;
  }
};



export const GetAllFollowList = async (Dfrom, Dto, EmployeeUserid) => {
  const url = `${Remote.BASE_URL}/GetAllFollowList`;

  console.log("Sending request:", { Dfrom, Dto, EmployeeUserid });

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ Dfrom, Dto, EmployeeUserid }),
    });

    console.log("Response status:", response.status);

    const text = await response.text(); // read raw response
    console.log("Raw response text:", text);

    // Try to parse JSON safely
    let result;
    try {
      result = JSON.parse(text);
    } catch (jsonError) {
      console.error("Failed to parse JSON:", jsonError);
      throw new Error("Invalid JSON response");
    }

    console.log("Parsed result:", result);
    return result;
  } catch (error) {
    console.error("Unable to fetch Follow List:", error);
    throw error;
  }
};