import Link from 'next/link'

const Logo: React.FC = () => {
  return (
    <Link href='/' className='flex items-center gap-2 text-2xl font-semibold'>
      <img src="https://media.licdn.com/dms/image/v2/D4D0BAQHmAPz_zwY_xw/company-logo_200_200/B4DaCkDZknK4AE-/0/1789458749986?e=1791417600&v=beta&t=X2cykQkMCStchiVdeeLpgjM-NOHYMc7RsMcyBFVklck" alt="AKCatalyst Logo" className="w-10 h-10 rounded-full" />
      <span>AKCATALYST SOFTWARE PRIVATE LIMITED</span>
    </Link>
  )
}

export default Logo
