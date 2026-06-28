

// getCities (Query)
// getPlacesByCity (Query)
// getMyList (Query) 
// addPlaceToMyList (Mutation)
// updateMyListItem (Mutation)

import { api } from "./api";
import { Place } from "../types/places"; 




interface FullApiPlace {
    _id: string;
    name: {
        en: string;
    };
    safety: {
        level: 'high' | 'medium' | 'low';
        label: string;
    };
    location: {
        geo: {
            type: string;
            coordinates: number[];
        };
        area: string;
    };
    city: string;
    image: string;
    description: string;
    rating: number;
    visitDuration: string;
    entryFee: string;
    timings: string;
    safetyTips: string[];
    cautions: string[];
}




interface PartialApiPlace {
    _id: string;
    name: {
        en: string;
    };
    safety: {
        label: string;
    };
    location: {
        area: string;
    };
    city: string;
    image: string;
    rating: number;
    visitDuration: string;
}


interface ApiMyListItem {
    _id: string;       // This is the ID of the *list item*
    tourist: string;
    place: PartialApiPlace; // Contains the partial place data
    status: string;
}



// The response from GET /api/planner/my-list
type ApiMyListResponse = {
    myList: ApiMyListItem[];
};




export type MyTodoItem = Place & {
    listItemId: string;
    status: string;
};



// Standard response types
type CitiesListResponse = {
    cities: string[];
};
type ApiPlacesListResponse = {
    places: FullApiPlace[];
};
type PlacesListResponse = Place[];

interface MyListItem {
    _id: string;
    tourist: string;
    place: string | FullApiPlace | PartialApiPlace;
    status: string;
}
type AddToListResponse = {
    message: string;
    item: MyListItem;
};
type UpdateListResponse = {
    message: string;
    item: MyListItem;
};
type DeleteListResponse = {
    message: string;
};



export const placesApi = api.injectEndpoints({
    endpoints: (builder) => ({

        
      

        // GET: /api/planner/cities
        getCities: builder.query<CitiesListResponse, void>({
            query: () => "planner/cities",
            providesTags: [{ type: 'Places', id: 'CITIES_LIST' }],
        }),




        // GET: /api/planner/places?city=...
        getPlacesByCity: builder.query<PlacesListResponse, string>({
            query: (city) => ({
                url: 'planner/places',
                params: { city }, 
            }),
            transformResponse: (response: ApiPlacesListResponse): PlacesListResponse => {
                // This converts the API response (with _id) to our app's 'Place' type
                return response.places.map((place) => ({
                    ...place,
                    id: place._id, 
                    name: {
                        en: place.name.en,
                        local: place.name.en, // Fallback, since API doesn't provide local
                    },
                    location: {
                        area: place.location.area,
                        coordinates: {
                            longitude: place.location.geo.coordinates[0],
                            latitude: place.location.geo.coordinates[1],
                        }
                    },
                }));
            },
            providesTags: (result, error, city) => 
                result 
                    ? [
                        ...result.map(({ id }) => ({ type: 'Places' as const, id })),
                        { type: 'Places', id: `LIST_${city}` },
                      ] 
                    : [{ type: 'Places', id: 'LIST' }],
        }),





        // GET: /api/planner/my-list
        getMyList: builder.query<MyTodoItem[], void>({
            query: () => 'planner/my-list',
            
            
            providesTags: [{ type: 'Places', id: 'MyList' }],
            
            transformResponse: (response: ApiMyListResponse): MyTodoItem[] => {
                return response.myList.map((item) => {
                    const place = item.place;
                    
                    // Helper to guess safety level from label
                    const guessLevel = (label: string): 'high' | 'medium' | 'low' => {
                        if (label.toLowerCase().includes('high')) return 'high';
                        if (label.toLowerCase().includes('medium')) return 'medium';
                        return 'low';
                    }

                    // Build a full "Place" object from the partial data
                    const formattedPlace: Place = {
                        id: place._id,
                        name: {
                            en: place.name.en,
                            local: place.name.en, // Fallback
                        },
                        city: place.city,
                        image: place.image,
                        rating: place.rating,
                        visitDuration: place.visitDuration,
                        location: {
                            area: place.location.area,
                            coordinates: {
                                latitude: 0, // Default value
                                longitude: 0, // Default value
                            }
                        },
                        safety: {
                            label: place.safety.label,
                            level: guessLevel(place.safety.label), // Guess level
                        },
                        // Add defaults for data not in the "myList" response
                        description: "No description provided in list view.",
                        timings: "N/A",
                        entryFee: "N/A",
                        safetyTips: [],
                        cautions: [],
                    };

                    // Return the Place, but add the listItemId and status
                    return {
                        ...formattedPlace,
                        listItemId: item._id, // The ID of the list item
                        status: item.status,     // The status (e.g., "Visited")
                    };
                });
            },
        }),

        



        // POST: /api/planner/my-list/add
        addPlaceToMyList: builder.mutation<AddToListResponse, string>({
            query: (placeId) => ({
                url: 'planner/my-list/add',
                method: 'POST',
                body: { placeId }, 
            }),
            // This tells RTK Query to refetch 'getMyList'
            invalidatesTags: [{ type: 'Places', id: 'MyList' }],
        }),



        // PATCH: /api/planner/my-list/:id
        updateMyListItem: builder.mutation<UpdateListResponse, { id: string, status: string }>({
            query: ({ id, status }) => ({
                url: `planner/my-list/${id}`,
                method: 'PATCH',
                body: { status },
            }),
            // This tells RTK Query to refetch 'getMyList'
            invalidatesTags: [{ type: 'Places', id: 'MyList' }],
        }),



        // DELETE: /api/planner/my-list/:id
        deleteMyListItem: builder.mutation<DeleteListResponse, string>({
            query: (id) => ({
                url: `planner/my-list/${id}`,
                method: 'DELETE',
            }),
            // This tells RTK Query to refetch 'getMyList'
            invalidatesTags: [{ type: 'Places', id: 'MyList' }],
        }),


        //note: server side does not have method to delet, i have to add it later

    }),
    overrideExisting: false, 
});




export const {
    useGetCitiesQuery,
    useGetPlacesByCityQuery,
    useGetMyListQuery,
    useAddPlaceToMyListMutation,
    useUpdateMyListItemMutation,
    useDeleteMyListItemMutation,
} = placesApi;