import { useState } from "react";
import {
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Box,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  SelectChangeEvent,
} from "@mui/material";
import axios from "axios";
import { HealthCheckRating, EntryWithoutId } from "../../types";
import patientService from "../../services/patients";

type EntryType = "Hospital" | "OccupationalHealthcare" | "HealthCheck";

interface EntryFormProps {
  patientId: string;
  onSuccess: () => void;
  setAlert: React.Dispatch<React.SetStateAction<string | null>>;
}

interface FormState {
  description: string;
  date: string;
  specialist: string;
  diagnosisCodes: string[];
  type: EntryType;
  // Hospital specific
  discharge: {
    date: string;
    criteria: string;
  };
  // OccupationalHealthcare specific
  employerName: string;
  sickLeave: {
    startDate: string;
    endDate: string;
  };
  // HealthCheck specific
  healthCheckRating: HealthCheckRating;
}

const EntryForm = ({ patientId, onSuccess, setAlert }: EntryFormProps) => {
  const [formData, setFormData] = useState<FormState>({
    description: "",
    date: "",
    specialist: "",
    diagnosisCodes: [],
    type: "HealthCheck",
    discharge: {
      date: "",
      criteria: "",
    },
    employerName: "",
    sickLeave: {
      startDate: "",
      endDate: "",
    },
    healthCheckRating: HealthCheckRating.Healthy,
  });

  // Temporary state for diagnosis codes input
  const [diagnosisCodesInput, setDiagnosisCodesInput] = useState<string>("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleDiagnosisCodesChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = event.target.value;
    setDiagnosisCodesInput(value);
    // Split by comma, trim whitespace, and filter out empty strings
    const codesArray = value
      .split(",")
      .map((code) => code.trim())
      .filter((code) => code !== "");
    setFormData({
      ...formData,
      diagnosisCodes: codesArray,
    });
  };

  const handleDischargeChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      discharge: {
        ...formData.discharge,
        [name]: value,
      },
    });
  };

  const handleSickLeaveChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      sickLeave: {
        ...formData.sickLeave,
        [name]: value,
      },
    });
  };

  const handleTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      type: event.target.value as EntryType,
    });
  };

  const handleHealthCheckRatingChange = (event: SelectChangeEvent<number>) => {
    setFormData({
      ...formData,
      healthCheckRating: Number(event.target.value) as HealthCheckRating,
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      // Submit logic will be implemented here
      const submitData: EntryWithoutId = {
        ...formData,
        type: formData.type,
        description: formData.description,
        date: formData.date,
        specialist: formData.specialist,
        diagnosisCodes: formData.diagnosisCodes,
        discharge: formData.discharge,
        sickLeave: formData.sickLeave,
        healthCheckRating: formData.healthCheckRating,
      };
      await patientService.createEntry(patientId, submitData);
      // Call onSuccess to refresh patient data
      onSuccess();
      // Reset form
      setFormData({
        description: "",
        date: "",
        specialist: "",
        diagnosisCodes: [],
        type: "HealthCheck",
        discharge: {
          date: "",
          criteria: "",
        },
        employerName: "",
        sickLeave: {
          startDate: "",
          endDate: "",
        },
        healthCheckRating: HealthCheckRating.Healthy,
      });
      setDiagnosisCodesInput("");
    } catch (error) {
      // Try to extract error message from backend response
      let errorMessage = "Error submitting entry";

      if (axios.isAxiosError(error)) {
        if (error.response?.data?.error) {
          // Backend returned a JSON error message
          errorMessage = error.response.data.error;
        } else if (error.message) {
          // Fallback to Axios error message
          errorMessage = error.message;
        }
      } else if (error instanceof Error) {
        // Fallback to generic Error message
        errorMessage = error.message;
      }

      console.error("Error submitting entry:", errorMessage);
      setAlert(errorMessage);
      setTimeout(() => {
        setAlert(null);
      }, 5000);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      <Typography variant="h5" gutterBottom>
        New Entry
      </Typography>

      {/* Common Fields */}
      <TextField
        required
        fullWidth
        margin="normal"
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleInputChange}
      />

      <TextField
        required
        fullWidth
        margin="normal"
        label="Date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleInputChange}
        InputLabelProps={{
          shrink: true,
        }}
      />

      <TextField
        required
        fullWidth
        margin="normal"
        label="Specialist"
        name="specialist"
        value={formData.specialist}
        onChange={handleInputChange}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Diagnosis Codes"
        name="diagnosisCodes"
        value={diagnosisCodesInput}
        onChange={handleDiagnosisCodesChange}
        helperText="Optional: Enter diagnosis codes separated by commas"
      />

      {/* Entry Type Selection */}
      <FormControl component="fieldset" margin="normal" required>
        <FormLabel component="legend">Entry Type</FormLabel>
        <RadioGroup
          row
          name="type"
          value={formData.type}
          onChange={handleTypeChange}
        >
          <FormControlLabel
            value="HealthCheck"
            control={<Radio />}
            label="Health Check"
          />
          <FormControlLabel
            value="OccupationalHealthcare"
            control={<Radio />}
            label="Occupational Healthcare"
          />
          <FormControlLabel
            value="Hospital"
            control={<Radio />}
            label="Hospital"
          />
        </RadioGroup>
      </FormControl>

      {/* Conditional Fields Based on Entry Type */}
      {formData.type === "Hospital" && (
        <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
          <Typography variant="h6" gutterBottom>
            Hospital Entry Details
          </Typography>
          <TextField
            required
            fullWidth
            margin="normal"
            label="Discharge Date"
            name="date"
            type="date"
            value={formData.discharge.date}
            onChange={handleDischargeChange}
            InputLabelProps={{
              shrink: true,
            }}
          />
          <TextField
            required
            fullWidth
            margin="normal"
            label="Discharge Criteria"
            name="criteria"
            value={formData.discharge.criteria}
            onChange={handleDischargeChange}
          />
        </Box>
      )}

      {formData.type === "OccupationalHealthcare" && (
        <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
          <Typography variant="h6" gutterBottom>
            Occupational Healthcare Details
          </Typography>
          <TextField
            required
            fullWidth
            margin="normal"
            label="Employer Name"
            name="employerName"
            value={formData.employerName}
            onChange={handleInputChange}
          />
          <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
            Sick Leave (Optional)
          </Typography>
          <TextField
            fullWidth
            margin="normal"
            label="Start Date"
            name="startDate"
            type="date"
            value={formData.sickLeave.startDate}
            onChange={handleSickLeaveChange}
            InputLabelProps={{
              shrink: true,
            }}
          />
          <TextField
            fullWidth
            margin="normal"
            label="End Date"
            name="endDate"
            type="date"
            value={formData.sickLeave.endDate}
            onChange={handleSickLeaveChange}
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Box>
      )}

      {formData.type === "HealthCheck" && (
        <Box sx={{ mt: 2, p: 2, border: "1px solid #ccc", borderRadius: 1 }}>
          <Typography variant="h6" gutterBottom>
            Health Check Details
          </Typography>
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Health Check Rating</InputLabel>
            <Select
              value={formData.healthCheckRating}
              label="Health Check Rating"
              onChange={handleHealthCheckRatingChange}
            >
              <MenuItem value={HealthCheckRating.Healthy}>
                Healthy ({HealthCheckRating.Healthy})
              </MenuItem>
              <MenuItem value={HealthCheckRating.LowRisk}>
                Low Risk ({HealthCheckRating.LowRisk})
              </MenuItem>
              <MenuItem value={HealthCheckRating.HighRisk}>
                High Risk ({HealthCheckRating.HighRisk})
              </MenuItem>
              <MenuItem value={HealthCheckRating.CriticalRisk}>
                Critical Risk ({HealthCheckRating.CriticalRisk})
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      )}

      {/* Submit Button */}
      <Box sx={{ mt: 3, mb: 2 }}>
        <Button type="submit" variant="contained" color="primary" fullWidth>
          Add Entry
        </Button>
      </Box>
    </Box>
  );
};

export default EntryForm;
