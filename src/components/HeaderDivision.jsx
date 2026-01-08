import { CgAddR } from "react-icons/cg";
import { IoSearchOutline } from "react-icons/io5";
import { FiDownload } from "react-icons/fi";
import { Box } from "@chakra-ui/react";
import { downloadCSV } from "../services/downloadService";
import { useDispatch } from "react-redux";
import { fetchDivisions } from "../redux/slices/divisionSlice";

const HeaderDivision = ({onOpen, searchTerms, setSearchTerms}) => {

  const dispatch = useDispatch();
  const handleDownload = async () => {
    const response = await downloadCSV('Division');
    const url = window.URL.createObjectURL(new Blob([response])) 
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', "divisions.csv")
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  const handleChange = (value) => {
    if(value !== ""){
      setSearchTerms(value);
    }else{
      setSearchTerms("");
      dispatch(fetchDivisions(''));
    }
  }

  const handleSearch = async () => {
    dispatch(fetchDivisions(searchTerms))
  }

  return (
    <div className="w-full">
      <h3 className="text-xl font-semibold px-4 text-gray-500">Manage Division</h3>
      <Box mt={6}>
        <div className="flex justify-between p-4 rounded-t-sm">
          <div className="flex items-center gap-3 border">
            <input
              type="search"
              value={searchTerms}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Search division"
              className="border-none focus:outline outline-none text-sm pl-2"
            />
            <div className="bg-gray-300 p-2.5">
              <IoSearchOutline className="cursor-pointer"  onClick={() => handleSearch()}/>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              to="/"
              className="bg-green-300 mr-5 p-2 rounded-sm flex items-center text-[#0C1F4B] text-sm"
              onClick={() => {
                onOpen();
              }}
            >
              Create New Division
              <CgAddR className="ml-3 w-10" />
            </button>

            <button
              type="button"
              className="bg-white border text-[#0C1F4B] px-6 py-2 rounded-sm flex items-center text-sm"
              onClick={() => handleDownload()}
            >
              CSV
              <FiDownload className="text-[#0C1F4B] ml-2" />
            </button>
          </div>
        </div>
      </Box>
    </div>
  );
};

export default HeaderDivision;
