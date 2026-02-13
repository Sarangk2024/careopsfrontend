import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">Welcome to CareOps</h1>
        <p className="mt-4 text-lg text-gray-600">
          The unified operations platform for your service business.
        </p>
        <div className="mt-8 space-x-4">
          <Link href="/auth/login" className="px-6 py-3 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
              Login
          </Link>
          <Link href="/auth/register" className="px-6 py-3 font-semibold text-indigo-700 bg-indigo-100 rounded-md hover:bg-indigo-200">
              Register
          </Link>
        </div>
      </div>
    </div>
  );
}
