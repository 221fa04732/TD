export default function SpinnerLoader(){
    return(<div class="h-64 flex items-center justify-center bg-gray-50">
        <div class="relative">
            <div class="w-10 h-10 border-4 border-gray-200 rounded-full"></div>
            <div class="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin absolute top-0"></div>
        </div>
    </div>
)}