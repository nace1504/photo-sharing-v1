import React from "react";
import { Typography, Button } from "@mui/material";

import "./styles.css";
import { useParams, Link } from "react-router-dom";
import models from "../../modelData/models";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  //const user = useParams();
  const { userId } = useParams(); // Lấy userId từ tham số URL
  const user = models.userModel(userId); // Lấy thông tin user từ model

  return (
    // <>
    //   <Typography variant="body1">
    //     This should be the UserDetail view of the PhotoShare app. Since it is
    //     invoked from React Router the params from the route will be in property match.
    //     So this should show details of user: {user.userId}.
    //     You can fetch the model for the user from models.userModel.
    //   </Typography>
    // </>
    <>
      <Typography>Location: {user.location}</Typography>
      <Typography>Occupation: {user.occupation}</Typography>
      <Typography>Description: {user.description}</Typography>
      <Button
        variant="contained"
        component={Link} // Chỉ định Button này hoạt động như một Link
        to={`/photos/${userId}`} // Đặt đường dẫn
        style={{ marginTop: "10px" }}
      >
        View Photos
      </Button>
    </>
  );
}

export default UserDetail;
