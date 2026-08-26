import { describe, it, expect } from 'vitest';
import { getKoreanAuthErrorMessage } from '../src/auth/authErrors';

describe('Firebase Authentication & Error Mapping Tests', () => {
  it('1. should map invalid-email error code to user-friendly Korean message', () => {
    const msg = getKoreanAuthErrorMessage('auth/invalid-email');
    expect(msg).toBe('올바른 이메일 형식을 입력해 주세요.');
  });

  it('2. should map email-already-in-use error code to Korean message', () => {
    const msg = getKoreanAuthErrorMessage('auth/email-already-in-use');
    expect(msg).toBe('이미 가입된 이메일입니다. 로그인해 주세요.');
  });

  it('3. should map weak-password error code to 8-character guidance message', () => {
    const msg = getKoreanAuthErrorMessage('auth/weak-password');
    expect(msg).toBe('비밀번호는 최소 8자 이상으로 설정해 주세요.');
  });

  it('4. should map credential errors to generic guidance without leaking account existence', () => {
    expect(getKoreanAuthErrorMessage('auth/wrong-password')).toBe('이메일 또는 비밀번호를 확인해 주세요.');
    expect(getKoreanAuthErrorMessage('auth/user-not-found')).toBe('이메일 또는 비밀번호를 확인해 주세요.');
    expect(getKoreanAuthErrorMessage('auth/invalid-credential')).toBe('이메일 또는 비밀번호를 확인해 주세요.');
    expect(getKoreanAuthErrorMessage('auth/invalid-login-credentials')).toBe('이메일 또는 비밀번호를 확인해 주세요.');
  });

  it('5. should map rate limit and network errors properly', () => {
    expect(getKoreanAuthErrorMessage('auth/too-many-requests')).toBe('로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.');
    expect(getKoreanAuthErrorMessage('auth/network-request-failed')).toBe('인터넷 연결을 확인한 뒤 다시 시도해 주세요.');
  });

  it('6. should map client validation errors (missing password, mismatch, etc.)', () => {
    expect(getKoreanAuthErrorMessage('auth/missing-email')).toBe('이메일을 입력해 주세요.');
    expect(getKoreanAuthErrorMessage('auth/missing-password')).toBe('비밀번호를 입력해 주세요.');
    expect(getKoreanAuthErrorMessage('auth/password-mismatch')).toBe('비밀번호가 서로 일치하지 않습니다.');
    expect(getKoreanAuthErrorMessage('auth/not-configured')).toBe('Firebase 설정이 등록되지 않았습니다. .env.local 파일을 확인해 주세요.');
  });

  it('7. should fall back to safe default message on unknown error code', () => {
    expect(getKoreanAuthErrorMessage('auth/unknown-error-xyz')).toBe('요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.');
  });

  it('8. Client-side email validation regex should accurately validate email strings', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(emailRegex.test('test@example.com')).toBe(true);
    expect(emailRegex.test('user.name@school.ac.kr')).toBe(true);
    expect(emailRegex.test('invalid-email')).toBe(false);
    expect(emailRegex.test('user@')).toBe(false);
    expect(emailRegex.test('@domain.com')).toBe(false);
    expect(emailRegex.test('user@domain')).toBe(false);
  });

  it('9. Client-side password rules should enforce minimum 8 characters', () => {
    const isPasswordValid = (pwd: string) => pwd.length >= 8;
    expect(isPasswordValid('1234567')).toBe(false);
    expect(isPasswordValid('12345678')).toBe(true);
    expect(isPasswordValid('Pass1234!')).toBe(true);
  });

  it('10. Client-side password confirmation matching should verify equality', () => {
    const checkMatch = (pwd: string, confirm: string) => pwd === confirm;
    expect(checkMatch('secret123', 'secret123')).toBe(true);
    expect(checkMatch('secret123', 'secret456')).toBe(false);
  });
});
