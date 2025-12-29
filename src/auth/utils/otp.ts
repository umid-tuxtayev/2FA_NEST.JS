export function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function otpExpireTime(minutes = 2) {
    return new Date(Date.now() + minutes * 60 * 1000);
}
