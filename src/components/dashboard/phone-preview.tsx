
import { Search, User } from 'lucide-react';

export function PhonePreview() {
  return (
    <div className="lg:sticky top-6">
      <h2 className="font-semibold text-lg mb-4 text-center">Page Preview</h2>
      <div className="bg-gray-200 p-4 rounded-3xl">
        <div className="bg-greenish-gray-700 border-8 border-greenish-gray-700 rounded-3xl w-[320px] mx-auto overflow-hidden shadow-2xl">
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="bg-gray-800 h-14 p-4 flex justify-between items-center text-white">
                <p className="font-semibold">Home</p>
                <Search className="h-5 w-5" />
            </div>
            <div className="p-4 space-y-4 bg-white min-h-[500px]">
              <div className="flex flex-col items-center text-center space-y-3 pt-8">
                  <div className="bg-green-500 rounded-full p-3 w-16 h-16 flex items-center justify-center">
                      <svg viewBox="0 0 100 100" className="w-full h-full text-white" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="30" r="20" />
                        <path d="M 20 80 C 20 60, 80 60, 80 80" />
                      </svg>
                  </div>
                  <p className="font-bold text-lg text-black">@daffonm</p>
              </div>
              <p className="text-sm text-center text-gray-400">jhhh</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
