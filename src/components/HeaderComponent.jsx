import { Link } from "react-router-dom";
import { CgAddR } from "react-icons/cg";
import { IoSearchOutline } from "react-icons/io5";
import { FiDownload } from "react-icons/fi";
import { Box } from "@chakra-ui/react";
import { downloadCSV } from "../services/downloadService";
import { useDispatch } from "react-redux";
import { fetchUserList } from "../redux/slices/userSlice";

const HeaderComponent = ({searchTerms, setSearchTerms}) => {

  const dispatch = useDispatch();
  const handleDownload = async () => {
    const response = await downloadCSV('Account');
    const url = window.URL.createObjectURL(new Blob([response])) 
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', "users.csv")
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  const handleChange = (value) => {
    if(value !== ""){
      setSearchTerms(value);
    }else{
      setSearchTerms("");
      dispatch(fetchUserList(''));
    }
  }

  const handleSearch = async () => {
    dispatch(fetchUserList(searchTerms))
  }

  return (
    <div className="w-full mt-4">
      <Box>
        <div className="flex justify-between p-4 rounded-t-sm">
          <div className="flex items-center gap-3 border">
            <input
              type="search"
              value={searchTerms}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Search user"
              className="border-none focus:outline outline-none text-sm pl-2"
            />
            <div className="bg-gray-300 p-2">
              <IoSearchOutline className="cursor-pointer"  onClick={() => handleSearch()}/>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* <Link
              to="#"
              className="bg-green-300 mr-5 p-2 rounded-sm flex items-center text-[#0C1F4B] text-sm"
            >
              Create New Staff
              <CgAddR className="ml-3 w-10" />
            </Link> */}

            <button
              type="button"
              className="bg-white border text-[#0C1F4B] px-4 py-1 rounded-sm flex items-center text-sm"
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

export default HeaderComponent;
