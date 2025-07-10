import api from "../axiosIntance/axiosinstance";

export const getData = async (url: string) => {
   try {
      const response = await api.get(url)
      return response?.data
   } catch (error) {
      throw error
   }
}

export const postData = async (url: string, formData: any) => {
   try {
      const response = await api.post(url, formData)
      return response?.data
   } catch (error) {
      throw error
   }
}

export const putData = async (formData: any, url: string) => {
   try {
      const response = await api.put(formData, url)
      return response?.data
   } catch (error) {
      throw error
   }
}


export const deleteDataWithId = async (id: string, url: string) => {
   try {
      const response = await api.delete(`${url}/${id}`)
      return response?.data
   } catch (error) {
      throw error
   }
}


export const registerUser = async (formData: any) => {
   try {
      const response = await postData("/user/register", formData,)
      return response
   } catch (error) {
      throw error
   }
}


export const loginUser = async (formData: any) => {
   try {
      const response = await postData("/user/login", formData,)
      return response
   } catch (error) {
      throw error
   }
}


export const logoutUser = async () => {
   try {
      const response = await getData("/user/logout")
      return response
   } catch (error) {
      throw error
   }
}

export const getAllOrganizer = async () => {
   try {
      const response = await getData("/user/allorganizer")
      return response
   } catch (error) {
      throw error
   }
}

export const craeteEvents = async (formData: any) => {
   try {
      const response = await postData("/event/create", formData,)
      return response
   } catch (error) {
      throw error
   }
}

export const getCurrentUser = async () => {
   try {
      const response = await getData("/user/getprofile")
      return response
   } catch (error) {
      throw error
   }
}
