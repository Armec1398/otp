import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('http://82.115.21.156:8000/accounts/login/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        country_code: '98',
        local_phone: '9123456789',
        language: 'Persian'
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return NextResponse.json({ 
        success: true, 
        message: 'اتصال به سرور موفق است',
        data 
      });
    } else {
      return NextResponse.json({ 
        success: false, 
        message: 'خطا در اتصال به سرور',
        status: response.status 
      });
    }
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'خطا در اتصال به سرور',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
