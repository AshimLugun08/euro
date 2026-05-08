import { Remote } from "../../utils/Remote";
import { getAccessToken } from "../../utils/Storage";

export const postEnquriyData = async (AddEnquiry) => {
  const url = `${Remote.BASE_URL}/AddEnquiry`;
  const formdata = new FormData();

  console.log('Add Enquiry==', AddEnquiry);

  // Append fields
  formdata.append("EmployeeUserId", AddEnquiry.EmployeeUserId);
  formdata.append("Name", AddEnquiry.Name);
  formdata.append("MobileNo", AddEnquiry.MobileNo);
  formdata.append("RequiredFor", AddEnquiry.RequiredFor);
  formdata.append("Location", AddEnquiry.cureentLocation);
  formdata.append("FollowUpDate", AddEnquiry.FollowUpDate);
  formdata.append("Remarks", AddEnquiry.Remarks);
  formdata.append("CategoryId", AddEnquiry.CategoryId);
  formdata.append("SubCategoryId", AddEnquiry.SubCategoryId);

  // Append location images
  if (AddEnquiry.locationImage && AddEnquiry.locationImage.length > 0) {
    AddEnquiry.locationImage.forEach((img, index) => {
      formdata.append("LiveLocationImage", {
        uri: img.uri,
        type: img.type || "image/jpeg",
        name: img.fileName || `image_${index}.jpg`,
      });
    });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formdata,
      redirect: "follow",
    });

    // First check response type
    const contentType = response.headers.get("content-type");
    const text = await response.text(); // read raw response

    if (contentType && contentType.includes("application/json")) {
      const result = JSON.parse(text); // parse JSON
      console.log("Result=", result);
      return result;
    } else {
      // Server returned HTML or something else
      console.error("Server returned non-JSON response:", text);
      throw new Error("Server returned non-JSON response");
    }
  } catch (error) {
    console.error("Enquiry submit error:", error);
    throw error;
  }
};



export const fetchEnquiryData = async () => {
  const url = `${Remote.BASE_URL}/AddEnquiry`;

  try {
    const tokenObj = await getAccessToken();
    const token = typeof tokenObj === 'string' ? tokenObj : tokenObj._j;

    console.log("token==", token);

    const requestOptions = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      redirect: "follow",
    };

    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log("result=", result);
    return result;
  } catch (error) {
    console.error("Enquiry fetch error:", error);
    throw error;
  }
};



export const fetchMoreEnquiriesa = async (nextUrl) => {
  console.log("nextUrl==",nextUrl)
  if (!nextUrl) throw new Error("nextUrl is required");

  const tokenObj = await getAccessToken();
  const token = typeof tokenObj === 'string' ? tokenObj : tokenObj._j;

  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    redirect: "follow",
  };

  const response = await fetch(nextUrl, requestOptions);
  

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const result = await response.json();
  return result;
};



export const UploadLeads = async (model) => {
  const url = `${Remote.BASE_URL}/UploadLeads`;
  const formdata = new FormData();


  console.log("model==",model)
  
  formdata.append("LeadId", model.LeadId);
  formdata.append("RequiredFor", model.RequiredFor);
  formdata.append("Location", model.Location);
  formdata.append("Name", model.Name);
  formdata.append("MobileNo", model.MobileNo);
  formdata.append("ZoneId", model.ZoneId);
  formdata.append("Location", model.Location);
  formdata.append("EmployeeUserId", model.EmployeeUserId);
  formdata.append("IsSelf", model.IsSelf);
  formdata.append("UserId", model.UserId);



  try {
    const requestOptions = {
      method: "POST",
      body: formdata,
      redirect: "follow",
    };

    const response = await fetch(url, requestOptions);
    const result = await response.json();
    console.log("result=", result);
    return result;
  } catch (error) {
    console.error("Upload Lead submit error:", error);
    throw error;
  }
};



export const getGrab = async (grabData) => {
  const url = `${Remote.BASE_URL}/CaptureLead`;

  const formdata = new FormData();
  formdata.append('LeadId', grabData?.LeadId);
  formdata.append('EmployeeUserId', grabData?.EmployeeUserId);

  console.log("Grab Data:", grabData);

  try {
    const requestOptions = {
      method: 'POST',
      body: formdata,
     
    };

    const response = await fetch(url, requestOptions);
    const result = await response.json();
    console.log("Grab Result:", result);
    return result;
  } catch (error) {
    console.error("Error in getGrab:", error);
    throw error;
  }
};



export const GetTotalLeadCount = async (EmployeeUserId) => {
  console.log('EmployeeUserId=apicount=',EmployeeUserId);
  
  const url = `${Remote.BASE_URL}/GetTotalLeadCount`;
  const formdata = new FormData();
  formdata.append('EmployeeUserId', EmployeeUserId);


  try {
    const requestOptions = {
      method: 'POST',
      body: formdata,
    };

    const response = await fetch(url, requestOptions);
    const result = await response.json();
    console.log("Total Lead Count Result:", result);
    return result;
  } catch (error) {
    console.error("Error in GetTotalLeadCount:", error);
    throw error;
  }
};



export const SaveFollowUpRemark = async (followRemark) => {
  console.log('follow date',followRemark);
  
  const url = `${Remote.BASE_URL}/SaveFollowUpRemark`;
  const formdata = new FormData();
  formdata.append('EnquiryId', followRemark?.EnquiryId);
  formdata.append('FollowUpDate', followRemark?.FollowUpDate);
  formdata.append('FollowUpdateRemarks', followRemark?.FollowUpdateRemarks);

  try {
    const requestOptions = {
      method: 'POST',
      body: formdata,
    };

    const response = await fetch(url, requestOptions);
    const result = await response.json();
    console.log("Remarkfollow:", result);
    return result;
  } catch (error) {
    console.error("Error in follow Remark:", error);
    throw error;
  }
};


export const ChangeEnqueryRemarks = async (followRemark) => {
  console.log('follow status',followRemark);
  
  const url = `${Remote.BASE_URL}/ChangeEnqueryRemarks`;
  const formdata = new FormData();
  formdata.append('ClientDealClosedId', followRemark?.ClientDealClosedId);
  formdata.append('GetCurrentStatus', followRemark?.GetCurrentStatus);
  formdata.append('Remarks', followRemark?.FollowUpdateRemarks);

  try {
    const requestOptions = {
      method: 'POST',
      body: formdata,
    };

    const response = await fetch(url, requestOptions);
    const result = await response.json();
    console.log("status change:", result);
    return result;
  } catch (error) {
    console.error("Error in status change:", error);
    throw error;
  }
};