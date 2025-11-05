import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

import {
  Typography,
  Card,
  CardContent,
  CardMedia,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";

const imagesCtx = require.context(
  "../../images",
  false,
  /\.(png|jpe?g|gif|webp|svg)$/
);
const getImage = (fileName) => {
  try {
    return imagesCtx(`./${fileName}`);
  } catch {
    return null;
  }
};

function fmt(dt) {
  try {
    return new Date(dt).toLocaleString("vi-VN"); // Đổi sang "vi-VN" cho thân thiện
  } catch {
    return String(dt);
  }
}

function UserPhotos() {
  const { userId: paramUserId } = useParams();
  const { pathname } = useLocation();

  const rawId = paramUserId || (pathname || "").split("/")[2] || "";
  const maybeNum = Number(rawId);
  const userId = Number.isNaN(maybeNum) ? rawId : maybeNum;

  const user = models.userModel(userId) ?? models.userModel(String(userId));

  const photos =
    models.photoOfUserModel(userId) ??
    models.photoOfUserModel(String(userId)) ??
    [];

  if (!user) return <Typography>User not found.</Typography>;

  return (
    <div className="user-photos">
      <Typography variant="h4" component="h2" gutterBottom>
        Photos of {user.first_name} {user.last_name}
      </Typography>

      {photos.length === 0 && <Typography>No photos.</Typography>}

      {photos.map((p) => {
        const imgSrc = getImage(p.file_name); // ← load từ src/images

        return (
          <Card key={p._id} sx={{ marginBottom: 3 }}>
            {imgSrc ? (
              <CardMedia
                component="img"
                image={imgSrc}
                alt={p.file_name}
                sx={{ display: "block" }}
              />
            ) : (
              <CardContent>
                <Typography color="error">
                  Không tìm thấy ảnh: <code>{p.file_name}</code> (đặt file trong{" "}
                  <code>src/images</code>)
                </Typography>
              </CardContent>
            )}

            <CardContent>
              <Typography variant="caption" color="textSecondary" gutterBottom>
                Posted: {fmt(p.date_time)}
              </Typography>

              <Typography variant="h6" component="div" sx={{ marginTop: 2 }}>
                Comments:
              </Typography>

              {(!p.comments || p.comments.length === 0) && (
                <Typography
                  variant="body2"
                  sx={{ fontStyle: "italic", color: "#666" }}
                >
                  No comments.
                </Typography>
              )}

              <List disablePadding>
                {p.comments?.map((c, index) => (
                  <React.Fragment key={c._id}>
                    <ListItem alignItems="flex-start" disableGutters>
                      <ListItemText
                        // primary = nội dung chính của bình luận
                        primary={c.comment}
                        // secondary = nội dung phụ (người đăng và ngày)
                        secondary={
                          <React.Fragment>
                            <Link to={`/users/${c.user._id}`}>
                              {c.user.first_name} {c.user.last_name}
                            </Link>{" "}
                            •{" "}
                            <span style={{ color: "#666" }}>
                              {fmt(c.date_time)}
                            </span>
                          </React.Fragment>
                        }
                      />
                    </ListItem>

                    {index < p.comments.length - 1 && (
                      <Divider component="li" />
                    )}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
export default UserPhotos;
