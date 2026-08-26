/**
 * Maps Firebase Auth error codes and validation errors to user-friendly Korean messages.
 * Avoids exposing sensitive internal system details or confirming account existence directly.
 */
export function getKoreanAuthErrorMessage(errorCode: string): string {
  switch (errorCode) {
    case 'auth/invalid-email':
      return '올바른 이메일 형식을 입력해 주세요.';

    case 'auth/email-already-in-use':
      return '이미 가입된 이메일입니다. 로그인해 주세요.';

    case 'auth/weak-password':
      return '비밀번호는 최소 8자 이상으로 설정해 주세요.';

    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
      return '이메일 또는 비밀번호를 확인해 주세요.';

    case 'auth/too-many-requests':
      return '로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.';

    case 'auth/network-request-failed':
      return '인터넷 연결을 확인한 뒤 다시 시도해 주세요.';

    case 'auth/user-disabled':
      return '관리자에 의해 비활성화된 계정입니다.';

    case 'auth/operation-not-allowed':
      return '이메일/비밀번호 로그인이 활성화되지 않았습니다. 관리자에게 문의하세요.';

    case 'auth/missing-email':
      return '이메일을 입력해 주세요.';

    case 'auth/missing-password':
      return '비밀번호를 입력해 주세요.';

    case 'auth/password-mismatch':
      return '비밀번호가 서로 일치하지 않습니다.';

    case 'auth/not-configured':
      return 'Firebase 설정이 등록되지 않았습니다. .env.local 파일을 확인해 주세요.';

    default:
      return '요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }
}
