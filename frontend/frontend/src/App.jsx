import React, { useState } from 'react';

const App = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('image', selectedImage);

    try {
      const response = await fetch('http://localhost:3000/image', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze image');
      }

      if (data.description) {
        setResult(data.description);
      } else {
        throw new Error('No description received from server');
      }
    } catch (err) {
      setError(err.message || 'Error processing image');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-7xl bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8 sm:mb-12 text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Photo Analysis
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 mb-8 sm:mb-12">
              <div className="w-full">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full p-4 sm:p-5 text-base sm:text-lg border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500 focus:border-transparent transition-all duration-300 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:transition-colors file:duration-300"
                  placeholder="Choose an image to analyze"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 sm:py-5 px-6 sm:px-8 text-lg sm:text-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl transition-all duration-300 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:transform-none"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Analyzing...</span>
                  </div>
                ) : (
                  'Analyze Image'
                )}
              </button>
            </form>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {previewUrl && (
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 text-center">Image Preview</h2>
                  <div className="bg-gray-50 rounded-xl p-4 sm:p-6">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-auto max-h-96 sm:max-h-[500px] object-contain mx-auto rounded-lg shadow-lg"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-6">
                {loading && (
                  <div className="text-center py-8 sm:py-12">
                    <div className="animate-pulse space-y-4">
                      <div className="mx-auto h-12 w-12 bg-blue-200 rounded-full flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                      </div>
                      <p className="text-lg sm:text-xl text-gray-600 font-medium">Processing your image...</p>
                      <p className="text-sm sm:text-base text-gray-500">This may take a few moments</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="bg-red-50 border-2 border-red-200 text-red-700 p-4 sm:p-6 rounded-xl shadow-lg">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">Error</h3>
                        <p className="text-base">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {result && (
                  <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 max-w-lg mx-auto">
                    {/* Window Controls */}
                    <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="flex-1"></div>
                        <div className="text-xs text-gray-500 font-medium">PhotoAnalysis</div>
                      </div>
                    </div>

                    {/* Post Header */}
                    <div className="px-4 py-3 flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">AI</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">ai_photo_analyst</h3>
                        <p className="text-xs text-gray-500">Just now</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path>
                        </svg>
                      </button>
                    </div>

                    {/* Post Content */}
                    <div>
                      <div className="px-4 pb-3">
                        <p className="text-gray-800 text-sm leading-relaxed">
                          <span className="font-semibold">✨ AI Analysis Complete!</span>
                        </p>
                        <p className="text-gray-600 text-sm mt-1 leading-relaxed">{result}</p>
                        <div className="mt-2 flex flex-wrap gap-1">
                          <span className="text-blue-600 text-xs">#aianalysis</span>
                          <span className="text-blue-600 text-xs">#photoanalysis</span>
                          <span className="text-blue-600 text-xs">#aiinsights</span>
                        </div>
                      </div>

                      {previewUrl && (
                        <div className="relative group">
                          <img
                            src={previewUrl}
                            alt="Analyzed Image"
                            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      )}

                      {/* ✅ Fixed Action Buttons Section */}
                      <div className="px-4 py-3 bg-white">
                        <div className="flex items-center justify-between bg-white">
                          <div className="flex items-center space-x-4 bg-white">
                            {/* Like Button */}
                            <button className="text-gray-700 hover:text-red-500 transition-colors p-2 rounded-full bg-white hover:bg-gray-100 shadow-sm">
                              <svg className="w-6 h-6 hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                              </svg>
                            </button>

                            {/* Comment Button */}
                            <button className="text-gray-700 hover:text-blue-500 transition-colors p-2 rounded-full bg-white hover:bg-gray-100 shadow-sm">
                              <svg className="w-6 h-6 hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                              </svg>
                            </button>

                            {/* Share Button */}
                            <button className="text-gray-700 hover:text-green-500 transition-colors p-2 rounded-full bg-white hover:bg-gray-100 shadow-sm">
                              <svg className="w-6 h-6 hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                              </svg>
                            </button>
                          </div>

                          {/* Save Button */}
                          <button className="text-gray-700 hover:text-yellow-500 transition-colors p-2 rounded-full bg-white hover:bg-gray-100 shadow-sm">
                            <svg className="w-6 h-6 hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
                            </svg>
                          </button>
                        </div>

                        <div className="mt-2">
                          <p className="text-sm font-semibold text-gray-900">AI analysis completed</p>
                        </div>

                        <div className="mt-2 space-y-1">
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">tech_enthusiast</span>{' '}
                            <span className="text-gray-600">This AI analysis is incredible! 🤖</span>
                          </p>
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">ai_lover</span>{' '}
                            <span className="text-gray-600">The detail in this analysis is amazing! 🔥</span>
                          </p>
                          <button className="text-sm text-gray-500 hover:text-gray-700">View analysis details</button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
