import React, { useState } from "react";
import { Upload, Button, message, Spin } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { extractProfileFromResume } from "../services/aiService";
import { useDispatch } from "react-redux";
import { setProfile } from "../features/candidateSlice";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const props = {
    beforeUpload: async (file) => {
      if (!file.name.endsWith(".pdf") && !file.name.endsWith(".docx")) {
        message.error("Only PDF or DOCX allowed!");
        return Upload.LIST_IGNORE;
      }
      setFile(file);

      setLoading(true);
      try {
        // Convert file to base64 text for AI
        const reader = new FileReader();
        reader.onload = async (e) => {
          const text = e.target.result;

          const profile = await extractProfileFromResume(text);
          dispatch(setProfile(profile));
          message.success("✅ Resume analyzed successfully!");
        };
        reader.readAsText(file);
      } catch (err) {
        console.error(err);
        message.error("Error analyzing resume");
      } finally {
        setLoading(false);
      }

      return false; // prevent auto-upload
    },
  };

  return (
    <div style={{ margin: 20 }}>
      <Upload {...props} maxCount={1}>
        <Button icon={<UploadOutlined />}>Upload Resume</Button>
      </Upload>
      {file && <p>📎 {file.name}</p>}
      {loading && (
        <div style={{ marginTop: 10 }}>
          <Spin size="large" /> <span>Analyzing resume…</span>
        </div>
      )}
    </div>
  );
}

export default ResumeUpload;
