
import React from 'react';
import { useModal } from '../../context/ModalContext';
import Modal from './Modal';
import LeadFormModal from './LeadFormModal';
import InfoModal from './InfoModal';
import VideoModal from './VideoModal';

const ModalContainer: React.FC = () => {
    const { isOpen, type, data, closeModal } = useModal();

    return (
        <Modal
            isOpen={isOpen}
            onClose={closeModal}
            maxWidth={type === 'VIDEO' ? 'max-w-md' : 'max-w-2xl'}
        >
            {type === 'LEAD' && <LeadFormModal initialPlan={data.plan} />}
            {type === 'INFO' && <InfoModal title={data.title} content={data.content} />}
            {type === 'VIDEO' && (
                <VideoModal
                    title={data.title}
                    videoUrl={data.videoUrl}
                    videoWebm={data.videoWebm}
                    videoMp4={data.videoMp4}
                />
            )}
        </Modal>
    );
};

export default ModalContainer;
