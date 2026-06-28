import { api } from './api'; // Import your main API slice


interface SignatureResponse {
  timestamp: number;
  signature: string;
  apiKey: string;
  cloudName: string;
}


interface SubmitIncidentRequest {
  coordinates: {
    latitude: number;
    longitude: number;
  };
  subject: string;
  description: string;
  imagePublicId: string; 
}


interface IncidentReporter {
  _id: string;
  fullName: string;
  mobile: string;
}


interface IncidentLocation {
  type: 'Point';
  coordinates: [number, number];
}


interface Incident {
  _id: string;
  reportedBy: IncidentReporter;
  location: IncidentLocation;
  subject: string;
  description: string;
  imagePublicId: string; 
  
  status: string;
  createdAt: string;
  updatedAt: string;
}

interface SubmitIncidentResponse {
  message: string;
  incident: Incident;
}



interface SosCoordinates {
  latitude: number;
  longitude: number;
}

interface SosRequest {
  coordinates: SosCoordinates;
}

interface SosResponse {
  message: string;
}




export const incidentApi = api.injectEndpoints({
  endpoints: (builder) => ({
    
    
    getUploadSignature: builder.mutation<SignatureResponse, void>({
      query: () => ({
        url: 'incidents/upload-signature',
        method: 'POST',
      }),
    }),


    
    
    submitIncident: builder.mutation<SubmitIncidentResponse, SubmitIncidentRequest>({
      query: (incidentData) => ({
        url: 'incidents/report',
        method: 'POST',
        body: incidentData, 
      }),
      invalidatesTags: ['Incident'], 
    }),



    triggerSos: builder.mutation<SosResponse, SosRequest>({
      query: (data) => ({
        url: 'incidents/trigger-sos',
        method: 'POST',
        body: data,
      }),
      // This will alert other parts of the app that a new incident exists
      invalidatesTags: ['Incident'], 
    }),


  }),
});




export const {
  useGetUploadSignatureMutation,
  useSubmitIncidentMutation,
  useTriggerSosMutation,
} = incidentApi;