import axios from "@/lib/axios";

const deleteConcurso = async (id: string) => {
    try {
        const response = await axios.delete(`/api/concursos/delete/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting concurso:', error);
        throw error;
    }
};

export default deleteConcurso;