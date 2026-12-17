import { useEffect, useRef, useState } from 'react';
import {
  Target, Pencil, Check, LogOut, Settings, ChevronRight, AlertCircle,
  Camera, Trash2,
} from 'lucide-react';
import { api } from '@/lib/api';
import { useUser, profileImageUrl } from '@/lib/user-context';
import { AxiosError } from 'axios';

interface MyPageProps {
  onLogout: () => void;
}

export function MyPage({ onLogout }: MyPageProps) {
  const { user, refresh: refreshUser } = useUser();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingGoal, setEditingGoal] = useState(false);
  const [goalH, setGoalH] = useState('1');
  const [goalM, setGoalM] = useState('0');
  const [savingGoal, setSavingGoal] = useState(false);

  const [editingName, setEditingName] = useState(false);
  const [nickname, setNickname] = useState('');
  const [savingName, setSavingName] = useState(false);

  const [savingPhoto, setSavingPhoto] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const goal = user?.mediaGoal ?? 60;
      setGoalH(String(Math.floor(goal / 60)));
      setGoalM(String(goal % 60));
      if (user) setNickname(user.nickname);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '내 정보를 불러오지 못했습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (user) setNickname(user.nickname);
  }, [user]);

  const saveGoal = async () => {
    const m = (parseInt(goalH || '0', 10) || 0) * 60 + (parseInt(goalM || '0', 10) || 0);
    const mediaGoal = Math.max(0, m);
    try {
      setSavingGoal(true);
      await api.patch('/user/me', { mediaGoal });
      await refreshUser();
      setEditingGoal(false);
    } catch(err) {
      setError(err instanceof AxiosError && err.response?.data || 
        '미디어 목표시간 저장에 실패했습니다.');
    } finally {
      setSavingGoal(false);
    }
  };

  const saveNickname = async () => {
    const trimmed = nickname.trim();
    if (trimmed.length < 1) return;
    try {
      setSavingName(true);
      await api.patch('/user/me', { nickname: trimmed });
      await refreshUser();
      setEditingName(false);
    } catch(err) {
      setError(err instanceof AxiosError && err.response?.data || 
        '닉네임 저장에 실패했습니다.');
    } finally {
      setSavingName(false);
    }
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void uploadPhoto(file);
    e.target.value = '';
  };

  const uploadPhoto = async (file: File) => {
    try {
      setSavingPhoto(true);
      const formData = new FormData();
      formData.append('profile', file);
      await api.patch('/user/me', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      await refreshUser();
    } catch {
      setError('사진 변경에 실패했습니다.');
    } finally {
      setSavingPhoto(false);
    }
  };

  const removePhoto = async () => {
    try {
      setSavingPhoto(true);
      await api.patch('/user/me', { removeProfile: true });
      await refreshUser();
    } catch {
      setError('사진 제거에 실패했습니다.');
    } finally {
      setSavingPhoto(false);
    }
  };

  if (loading) {
    return (
      <div className="px-5 pt-6 pb-28 animate-fade-in space-y-5">
        <div className="h-6 w-24 bg-sage-100 rounded animate-pulse" />
        <div className="card p-5 h-24 animate-pulse bg-sage-50" />
        <div className="card p-5 h-48 animate-pulse bg-sage-50" />
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="px-5 pt-6 pb-28 animate-fade-in">
        <div className="card p-6 flex flex-col items-center gap-3 text-center">
          <AlertCircle className="w-8 h-8 text-accent-clay" />
          <p className="text-sm text-sage-600 font-medium">{error ?? '데이터가 없습니다.'}</p>
          <button
            onClick={fetchData}
            className="btn-base h-10 px-5 bg-sage-600 text-white text-sm"
          >
            다시 시도
          </button>
        </div>
      </div>
    );
  }

  const goalMediaMin = user.mediaGoal ?? 60;
  const avatarUrl = profileImageUrl(user.profile);

  return (
    <div className="px-5 pt-6 pb-28 animate-fade-in space-y-5">
      <header className="flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-sage-800">마이페이지</h2>
        <Settings className="w-5 h-5 text-sage-400" />
      </header>

      {/* Profile section */}
      <section className="card p-5 animate-scale-in">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={user.nickname}
                className="w-16 h-16 rounded-3xl object-cover shadow-soft"
              />
            ) : (
              <div className="w-16 h-16 rounded-3xl bg-sage-200 flex items-center justify-center text-sage-500 text-xl font-semibold shadow-soft">
                {user.nickname.charAt(0)}
              </div>
            )}
            {savingPhoto && (
              <div className="absolute inset-0 rounded-3xl bg-white/70 flex items-center justify-center">
                <span className="w-5 h-5 rounded-full border-2 border-sage-300 border-t-sage-600 animate-spin" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            {editingName ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  maxLength={20}
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && saveNickname()}
                  className="flex-1 min-w-0 rounded-xl bg-white border border-sage-200 px-3 py-2 text-sage-800 font-display font-semibold text-base focus:outline-none focus:ring-2 focus:ring-sage-300"
                />
                <button
                  onClick={saveNickname}
                  disabled={savingName}
                  className="w-9 h-9 rounded-xl bg-sage-600 text-white flex items-center justify-center shrink-0"
                >
                  {savingName ? (
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <p className="font-display text-lg font-semibold text-sage-800 truncate">
                  {user.nickname}
                </p>
                <button
                  onClick={() => { setNickname(user.nickname); setEditingName(true); }}
                  className="w-7 h-7 rounded-lg bg-sage-50 text-sage-400 flex items-center justify-center shrink-0 hover:bg-sage-100 hover:text-sage-600 transition"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            <span className="inline-flex items-center gap-1 mt-1.5 rounded-full bg-sage-100 px-2.5 py-0.5 text-[11px] font-medium text-sage-700">
              <span className="w-1.5 h-1.5 rounded-full bg-sage-500" />
              미라클 클럽 멤버
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            className="hidden"
          />
          <button
            onClick={() => fileRef.current?.click()}
            disabled={savingPhoto}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-sage-50 text-sage-700 text-xs font-medium py-2.5 hover:bg-sage-100 transition no-tap-highlight"
          >
            <Camera className="w-3.5 h-3.5" />
            {avatarUrl ? '사진 변경' : '사진 등록'}
          </button>
          {avatarUrl && (
            <button
              onClick={removePhoto}
              disabled={savingPhoto}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-error-500/5 text-error-600 text-xs font-medium py-2.5 px-3.5 hover:bg-error-500/10 transition no-tap-highlight"
            >
              <Trash2 className="w-3.5 h-3.5" />
              제거
            </button>
          )}
        </div>
      </section>

      {/* Goal section */}
      <section className="card p-5 animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center gap-2 mb-4">
          <span className="w-7 h-7 rounded-xl bg-accent-amber/15 text-accent-amber flex items-center justify-center">
            <Target className="w-4 h-4" />
          </span>
          <h3 className="font-display text-base font-semibold text-sage-800">나의 미라밸 목표</h3>
        </div>

        {editingGoal ? (
          <div className="space-y-3">
            <p className="text-xs text-sage-500">하루 미디어 사용 제한 시간</p>
            <div className="flex items-center gap-2">
              <NumberBox value={goalH} onChange={setGoalH} max={12} label="시" />
              <NumberBox value={goalM} onChange={setGoalM} max={59} label="분" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={saveGoal}
                disabled={savingGoal}
                className="btn-base flex-1 h-11 bg-sage-600 text-white text-sm"
              >
                {savingGoal ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                ) : (
                  <>
                    <Check className="w-4 h-4" /> 저장
                  </>
                )}
              </button>
              <button
                onClick={() => setEditingGoal(false)}
                className="btn-base flex-1 h-11 bg-sage-50 text-sage-600 text-sm"
              >
                취소
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setEditingGoal(true)}
            className="w-full flex items-center justify-between rounded-2xl bg-sage-50 px-4 py-3.5 no-tap-highlight hover:bg-sage-100 transition"
          >
            <div className="text-left">
              <p className="text-xs text-sage-400">하루 미디어 제한</p>
              <p className="font-display text-lg font-semibold text-sage-800 mt-0.5">
                {Math.floor(goalMediaMin / 60)}시간 {goalMediaMin % 60}분
              </p>
            </div>
            <Pencil className="w-4 h-4 text-sage-400" />
          </button>
        )}
      </section>

      <button
        onClick={onLogout}
        className="btn-base w-full h-13 py-3.5 bg-white text-error-600 border border-error-500/20 text-sm hover:bg-error-500/5 animate-fade-in"
        style={{ animationDelay: '0.3s' }}
      >
        <LogOut className="w-4 h-4" />
        로그아웃
      </button>

      <div className="flex items-center justify-center gap-1 pt-1 text-[11px] text-sage-300">
        Miracle: Media Life Class
        <ChevronRight className="w-3 h-3" />
      </div>
    </div>
  );
}

function NumberBox({
  value,
  onChange,
  max,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  max: number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-20 rounded-2xl bg-white border border-sage-200 px-3 py-2.5 text-center text-sage-800 focus:outline-none focus:ring-2 focus:ring-sage-300"
      />
      <span className="text-sm text-sage-500 font-medium">{label}</span>
    </div>
  );
}
